/**
 * Thin NPC enchant / socket catalogs from ozro_npc_enchant_* evidence tables.
 * Not a full enchant simulator — stones, targets, and A→A+ transforms only.
 */
import { query } from '../../services/mariadb.js';
import { findItemIdsByDisplayName, getItemDisplayName } from './itemInfo.js';
import { buildTokenMatchClause } from './textSearch.js';
import { T, parsePagination } from './gameDb.js';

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

function scriptLabel(scriptPath) {
    const path = clean(scriptPath) || '';
    const base = path.split('/').pop() || path;
    return base.replace(/\.txt$/i, '') || path || 'script';
}

function mapItemRow(row) {
    const itemId = num(row.item_id);
    return {
        itemId,
        name: getItemDisplayName(itemId) || row.display_name || row.item_name || row.aegis_name,
        nameAegis: row.aegis_name || null,
        type: row.item_type || null,
        role: clean(row.role)
    };
}

function mapSourceSummary(row) {
    return {
        id: clean(row.npc_enchant_source_id),
        kind: clean(row.kind),
        scriptPath: clean(row.script_path),
        label: scriptLabel(row.script_path),
        stoneCount: num(row.stone_count) ?? 0,
        targetCount: num(row.target_count) ?? 0,
        transformCount: num(row.transform_count) ?? 0,
        getitem2Count: num(row.getitem2_count) ?? 0
    };
}

function mapTransform(row) {
    const fromId = num(row.from_item_id);
    const toId = num(row.to_item_id);
    return {
        id: clean(row.npc_item_transform_id),
        sourceId: clean(row.npc_enchant_source_id),
        scriptPath: clean(row.script_path),
        label: scriptLabel(row.script_path),
        funcName: clean(row.func_name),
        transformKind: clean(row.transform_kind),
        from: {
            itemId: fromId,
            name: getItemDisplayName(fromId) || row.from_display_name || row.from_name || row.from_aegis,
            nameAegis: row.from_aegis || null,
            type: row.from_type || null
        },
        to: {
            itemId: toId,
            name: getItemDisplayName(toId) || row.to_display_name || row.to_name || row.to_aegis,
            nameAegis: row.to_aegis || null,
            type: row.to_type || null
        }
    };
}

/** Enchanting sources with at least one stone or target evidence row. */
function enchantingUsefulSql(alias = 's') {
    return `${alias}.kind = 'enchanting'
      AND (COALESCE(${alias}.stone_count, 0) > 0 OR COALESCE(${alias}.target_count, 0) > 0)`;
}

export async function getEnchantMeta() {
    const [[enchantRow], [socketRow], [transformRow]] = await Promise.all([
        query(
            `SELECT COUNT(*) AS count
             FROM \`${T.NPC_ENCHANT_SOURCES}\` s
             WHERE ${enchantingUsefulSql('s')}`
        ),
        query(
            `SELECT COUNT(*) AS count
             FROM \`${T.NPC_ENCHANT_SOURCES}\` s
             WHERE s.kind = 'socketing' AND COALESCE(s.transform_count, 0) > 0`
        ),
        query(
            `SELECT COUNT(*) AS count
             FROM \`${T.NPC_ITEM_TRANSFORMS}\`
             WHERE transform_kind = 'socketing'`
        )
    ]);
    return {
        enchantSources: Number(enchantRow?.count) || 0,
        socketSources: Number(socketRow?.count) || 0,
        socketTransforms: Number(transformRow?.count) || 0
    };
}

export async function searchEnchants(params = {}) {
    const { page, limit, offset } = parsePagination(params);
    const q = clean(params.q);
    const where = [enchantingUsefulSql('s')];
    const values = [];

    if (q) {
        const like = `%${q}%`;
        const orParts = ['s.script_path LIKE ?'];
        values.push(like);

        const asId = Number(q);
        if (Number.isFinite(asId) && asId > 0) {
            orParts.push(`EXISTS (
                SELECT 1 FROM \`${T.NPC_ENCHANT_ITEMS}\` ei
                WHERE ei.npc_enchant_source_id = s.npc_enchant_source_id
                  AND ei.item_id = ?
            )`);
            values.push(asId);
        }

        const nameIds = findItemIdsByDisplayName(q, 40);
        if (nameIds.length) {
            const ph = nameIds.map(() => '?').join(', ');
            orParts.push(`EXISTS (
                SELECT 1 FROM \`${T.NPC_ENCHANT_ITEMS}\` ei
                WHERE ei.npc_enchant_source_id = s.npc_enchant_source_id
                  AND ei.item_id IN (${ph})
            )`);
            values.push(...nameIds);
        }

        const token = buildTokenMatchClause('s', ['s.script_path'], q);
        if (token) {
            orParts.push(`(${token.clause})`);
            values.push(...token.values);
        }

        where.push(`(${orParts.join(' OR ')})`);
    }

    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
    const [countRow] = await query(
        `SELECT COUNT(*) AS total FROM \`${T.NPC_ENCHANT_SOURCES}\` s ${whereSql}`,
        values
    );
    const total = Number(countRow?.total) || 0;
    const rows = await query(
        `SELECT s.*
         FROM \`${T.NPC_ENCHANT_SOURCES}\` s
         ${whereSql}
         ORDER BY COALESCE(s.stone_count, 0) + COALESCE(s.target_count, 0) DESC,
                  s.script_path ASC
         LIMIT ? OFFSET ?`,
        [...values, limit, offset]
    );

    return {
        page,
        limit,
        total,
        results: rows.map(mapSourceSummary)
    };
}

export async function getEnchantById(id) {
    const sourceId = clean(id);
    if (!sourceId) return null;
    const [source] = await query(
        `SELECT * FROM \`${T.NPC_ENCHANT_SOURCES}\`
         WHERE npc_enchant_source_id = ? AND kind = 'enchanting'
         LIMIT 1`,
        [sourceId]
    );
    if (!source) return null;

    const itemRows = await query(
        `SELECT ei.item_id, ei.role, ei.evidence,
                i.aegis_name, i.type AS item_type, i.display_name, i.name AS item_name
         FROM \`${T.NPC_ENCHANT_ITEMS}\` ei
         LEFT JOIN \`${T.ITEMS}\` i ON i.item_id = ei.item_id
         WHERE ei.npc_enchant_source_id = ?
           AND ei.role IN ('stone', 'target')
         ORDER BY ei.role ASC, ei.item_id ASC`,
        [sourceId]
    );

    const stones = [];
    const targets = [];
    for (const row of itemRows) {
        const mapped = mapItemRow(row);
        if (row.role === 'stone') stones.push(mapped);
        else if (row.role === 'target') targets.push(mapped);
    }

    return {
        ...mapSourceSummary(source),
        stones,
        targets,
        note: 'Inventario de evidencia de scripts (piedras/objetivos). No incluye tasas ni menús de slots.'
    };
}

export async function searchSockets(params = {}) {
    const { page, limit, offset } = parsePagination(params);
    const q = clean(params.q);
    const where = [`t.transform_kind = 'socketing'`];
    const values = [];

    if (q) {
        const like = `%${q}%`;
        const orParts = [
            't.script_path LIKE ?',
            't.func_name LIKE ?',
            'fi.aegis_name LIKE ?',
            'ti.aegis_name LIKE ?',
            'fi.name LIKE ?',
            'ti.name LIKE ?',
            'fi.display_name LIKE ?',
            'ti.display_name LIKE ?'
        ];
        values.push(like, like, like, like, like, like, like, like);

        const asId = Number(q);
        if (Number.isFinite(asId) && asId > 0) {
            orParts.push('(t.from_item_id = ? OR t.to_item_id = ?)');
            values.push(asId, asId);
        }

        const nameIds = findItemIdsByDisplayName(q, 40);
        if (nameIds.length) {
            const ph = nameIds.map(() => '?').join(', ');
            orParts.push(`(t.from_item_id IN (${ph}) OR t.to_item_id IN (${ph}))`);
            values.push(...nameIds, ...nameIds);
        }

        where.push(`(${orParts.join(' OR ')})`);
    }

    const whereSql = `WHERE ${where.join(' AND ')}`;
    const joinSql = `
        FROM \`${T.NPC_ITEM_TRANSFORMS}\` t
        LEFT JOIN \`${T.ITEMS}\` fi ON fi.item_id = t.from_item_id
        LEFT JOIN \`${T.ITEMS}\` ti ON ti.item_id = t.to_item_id
    `;

    const [countRow] = await query(
        `SELECT COUNT(*) AS total ${joinSql} ${whereSql}`,
        values
    );
    const total = Number(countRow?.total) || 0;
    const rows = await query(
        `SELECT t.*,
                fi.aegis_name AS from_aegis, fi.type AS from_type,
                fi.display_name AS from_display_name, fi.name AS from_name,
                ti.aegis_name AS to_aegis, ti.type AS to_type,
                ti.display_name AS to_display_name, ti.name AS to_name
         ${joinSql}
         ${whereSql}
         ORDER BY t.script_path ASC, t.from_item_id ASC, t.to_item_id ASC
         LIMIT ? OFFSET ?`,
        [...values, limit, offset]
    );

    return {
        page,
        limit,
        total,
        results: rows.map(mapTransform)
    };
}
