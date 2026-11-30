/**
 * Produce / crafting recipes from ozro_recipes + ozro_recipe_materials.
 */
import { query } from '../../services/mariadb.js';
import { findItemIdsByDisplayName, getItemDisplayName } from './itemInfo.js';
import { buildTokenMatchClause } from './textSearch.js';
import { T, chanceToPercent, parseCsv, parsePagination } from './gameDb.js';

const KNOWN_FAMILIES = [
    'weapon',
    'cooking',
    'cooking_extended',
    'mix_cooking',
    'potions',
    'stones_metals',
    'elemental_converters',
    'ancilla_runes',
    'gx_poisons',
    'change_material',
    'special_pharmacy',
    'manufacture_machine',
    'bionic_pharmacy'
];

function num(value) {
    if (value == null || value === '') return null;
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
}

function clean(value) {
    if (value == null) return null;
    const text = String(value).trim();
    return text || null;
}

function mapSuccessChance(row) {
    const status = clean(row.success_status);
    if (status === 'variable') {
        return {
            successStatus: status,
            successChance: null,
            successChancePercent: null,
            successChanceUnit: clean(row.success_chance_unit),
            successNote: clean(row.success_note)
        };
    }
    const chance = num(row.success_chance);
    const unit = clean(row.success_chance_unit) || 'per_10000';
    return {
        successStatus: status,
        successChance: chance,
        successChancePercent: chance == null ? null : chanceToPercent(chance, unit),
        successChanceUnit: unit,
        successNote: clean(row.success_note)
    };
}

function mapMaterial(row) {
    return {
        itemId: num(row.item_id),
        name: getItemDisplayName(row.item_id) || row.display_name || row.item_name || row.aegis_name,
        nameAegis: row.aegis_name || null,
        amount: num(row.amount) ?? 1,
        role: clean(row.role),
        index: num(row.material_index) ?? num(row.index)
    };
}

function mapRecipeSummary(row, materials = null) {
    const success = mapSuccessChance(row);
    return {
        recipeId: clean(row.recipe_id),
        produceId: num(row.produce_id),
        family: clean(row.recipe_family),
        itemLv: num(row.item_lv),
        resultItemId: num(row.result_item_id),
        resultName:
            getItemDisplayName(row.result_item_id)
            || row.result_display_name
            || row.result_item_name
            || row.result_aegis_name,
        resultAegisName: clean(row.result_aegis_name),
        resultAmount: num(row.result_amount) ?? 1,
        requireSkillId: num(row.require_skill_id),
        requireSkillName: clean(row.require_skill_name),
        requireSkillLv: num(row.require_skill_lv),
        zenyCost: num(row.zeny_cost),
        zenyStatus: clean(row.zeny_status),
        ...success,
        materialCount: materials ? materials.length : num(row.material_count),
        ...(materials ? { materials } : {})
    };
}

async function loadMaterialsForRecipes(recipeIds) {
    if (!recipeIds.length) return new Map();
    const placeholders = recipeIds.map(() => '?').join(', ');
    const rows = await query(
        `SELECT
            rm.recipe_id,
            rm.item_id,
            rm.aegis_name,
            rm.amount,
            rm.role,
            rm.\`index\` AS material_index,
            i.display_name,
            i.name AS item_name
         FROM \`${T.RECIPE_MATERIALS}\` rm
         LEFT JOIN \`${T.ITEMS}\` i ON i.item_id = rm.item_id
         WHERE rm.recipe_id IN (${placeholders})
         ORDER BY rm.\`index\` ASC, rm.item_id ASC`,
        recipeIds
    );
    const byRecipe = new Map();
    for (const row of rows) {
        if (!byRecipe.has(row.recipe_id)) byRecipe.set(row.recipe_id, []);
        byRecipe.get(row.recipe_id).push(mapMaterial(row));
    }
    return byRecipe;
}

export async function getRecipeMeta() {
    const rows = await query(
        `SELECT recipe_family AS family, COUNT(*) AS count
         FROM \`${T.RECIPES}\`
         GROUP BY recipe_family
         ORDER BY count DESC, recipe_family ASC`
    );
    const families = {};
    for (const row of rows) {
        const key = clean(row.family) || 'unknown';
        families[key] = Number(row.count) || 0;
    }
    return {
        families,
        knownFamilies: KNOWN_FAMILIES,
        uiTabs: {
            cooking: ['cooking', 'cooking_extended', 'mix_cooking'],
            alchemy: ['potions'],
            forging: ['weapon']
        }
    };
}

export async function searchRecipes(params) {
    const { page, limit, offset } = parsePagination(params);
    const q = typeof params.q === 'string' ? params.q.trim() : '';
    const families = parseCsv(params.family).map((f) => f.toLowerCase()).filter(Boolean);

    const conditions = [];
    const values = [];

    if (families.length) {
        const placeholders = families.map(() => '?').join(', ');
        conditions.push(`r.recipe_family IN (${placeholders})`);
        values.push(...families);
    }

    if (q) {
        if (/^\d+$/.test(q)) {
            const itemId = parseInt(q, 10);
            conditions.push(`(
                r.result_item_id = ?
                OR EXISTS (
                    SELECT 1 FROM \`${T.RECIPE_MATERIALS}\` mq
                    WHERE mq.recipe_id = r.recipe_id AND mq.item_id = ?
                )
            )`);
            values.push(itemId, itemId);
        } else {
            const displayIds = findItemIdsByDisplayName(q, 200);
            const resultMatch = buildTokenMatchClause('r', [
                'r.result_aegis_name',
                'COALESCE(ri.display_name, \'\')',
                'COALESCE(ri.name, \'\')',
                'COALESCE(r.require_skill_name, \'\')'
            ], q);
            const matMatch = buildTokenMatchClause('mq', [
                'mq.aegis_name',
                'COALESCE(mi.display_name, \'\')',
                'COALESCE(mi.name, \'\')'
            ], q);
            const orParts = [];
            if (resultMatch) {
                orParts.push(`(${resultMatch.clause})`);
                values.push(...resultMatch.values);
            }
            if (matMatch) {
                orParts.push(`EXISTS (
                    SELECT 1 FROM \`${T.RECIPE_MATERIALS}\` mq
                    LEFT JOIN \`${T.ITEMS}\` mi ON mi.item_id = mq.item_id
                    WHERE mq.recipe_id = r.recipe_id AND (${matMatch.clause})
                )`);
                values.push(...matMatch.values);
            }
            if (displayIds.length) {
                const placeholders = displayIds.map(() => '?').join(', ');
                orParts.push(`(
                    r.result_item_id IN (${placeholders})
                    OR EXISTS (
                        SELECT 1 FROM \`${T.RECIPE_MATERIALS}\` mq
                        WHERE mq.recipe_id = r.recipe_id AND mq.item_id IN (${placeholders})
                    )
                )`);
                values.push(...displayIds, ...displayIds);
            }
            if (orParts.length) {
                conditions.push(`(${orParts.join(' OR ')})`);
            }
        }
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    const countRows = await query(
        `SELECT COUNT(*) AS total
         FROM \`${T.RECIPES}\` r
         LEFT JOIN \`${T.ITEMS}\` ri ON ri.item_id = r.result_item_id
         ${where}`,
        values
    );
    const total = Number(countRows[0]?.total) || 0;

    const rows = await query(
        `SELECT
            r.recipe_id,
            r.produce_id,
            r.recipe_family,
            r.item_lv,
            r.result_item_id,
            r.result_aegis_name,
            r.result_amount,
            r.require_skill_id,
            r.require_skill_name,
            r.require_skill_lv,
            r.zeny_cost,
            r.zeny_status,
            r.success_chance,
            r.success_chance_unit,
            r.success_status,
            r.success_note,
            ri.display_name AS result_display_name,
            ri.name AS result_item_name,
            (
                SELECT COUNT(*) FROM \`${T.RECIPE_MATERIALS}\` mc
                WHERE mc.recipe_id = r.recipe_id
            ) AS material_count
         FROM \`${T.RECIPES}\` r
         LEFT JOIN \`${T.ITEMS}\` ri ON ri.item_id = r.result_item_id
         ${where}
         ORDER BY r.recipe_family ASC, r.item_lv ASC, r.produce_id ASC, r.recipe_id ASC
         LIMIT ? OFFSET ?`,
        [...values, limit, offset]
    );

    return {
        total,
        page,
        limit,
        results: rows.map((row) => mapRecipeSummary(row))
    };
}

export async function getRecipeById(rawId) {
    const id = clean(rawId);
    if (!id) return null;

    const rows = await query(
        `SELECT
            r.recipe_id,
            r.produce_id,
            r.recipe_family,
            r.item_lv,
            r.result_item_id,
            r.result_aegis_name,
            r.result_amount,
            r.require_skill_id,
            r.require_skill_name,
            r.require_skill_lv,
            r.zeny_cost,
            r.zeny_status,
            r.zeny_note,
            r.success_chance,
            r.success_chance_unit,
            r.success_status,
            r.success_note,
            r.fail_result_item_id,
            r.fail_status,
            r.source_kind,
            r.source_file,
            ri.display_name AS result_display_name,
            ri.name AS result_item_name
         FROM \`${T.RECIPES}\` r
         LEFT JOIN \`${T.ITEMS}\` ri ON ri.item_id = r.result_item_id
         WHERE r.recipe_id = ?
         LIMIT 1`,
        [id]
    );
    if (!rows.length) return null;

    const row = rows[0];
    const materialsByRecipe = await loadMaterialsForRecipes([row.recipe_id]);
    const materials = materialsByRecipe.get(row.recipe_id) || [];
    return {
        ...mapRecipeSummary(row, materials),
        zenyNote: clean(row.zeny_note),
        failResultItemId: num(row.fail_result_item_id),
        failStatus: clean(row.fail_status),
        sourceKind: clean(row.source_kind),
        sourceFile: clean(row.source_file)
    };
}
