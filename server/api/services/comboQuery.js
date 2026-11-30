/**
 * Item combo catalog (card combos + equipment sets) from ozro_item_combo_*.
 */
import { query } from '../../services/mariadb.js';
import { findItemIdsByDisplayName, getItemDisplayName } from './itemInfo.js';
import { buildTokenMatchClause } from './textSearch.js';
import { T, parseJsonColumn, parsePagination } from './gameDb.js';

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

function mapMember(row) {
    return {
        itemId: num(row.item_id),
        name: getItemDisplayName(row.item_id) || row.display_name || row.item_name || row.aegis_name,
        nameAegis: row.aegis_name || null,
        type: row.item_type || null,
        index: num(row.member_index) ?? num(row.index)
    };
}

function mapSetSummary(row, members = []) {
    return {
        setId: clean(row.combo_set_id),
        groupId: clean(row.combo_group_id),
        index: num(row.set_index) ?? num(row.index),
        memberCount: num(row.member_count) ?? members.length,
        members,
        scriptBody: clean(row.script_body),
        parsedEffects: parseJsonColumn(row.parsed_effects, []),
        parseStatus: clean(row.parse_status),
        setCount: num(row.set_count)
    };
}

/** All members of a set are type Card (unknown/missing type does not count as card). */
function cardKindExistsSql(setAlias = 's') {
    return `NOT EXISTS (
        SELECT 1
        FROM \`${T.ITEM_COMBO_MEMBERS}\` mk
        LEFT JOIN \`${T.ITEMS}\` ik ON ik.item_id = mk.item_id
        WHERE mk.combo_set_id = ${setAlias}.combo_set_id
          AND COALESCE(ik.type, '') <> 'Card'
    )
    AND EXISTS (
        SELECT 1
        FROM \`${T.ITEM_COMBO_MEMBERS}\` mk2
        WHERE mk2.combo_set_id = ${setAlias}.combo_set_id
    )`;
}

/** At least one member is not a Card (or has unknown type). */
function equipmentKindExistsSql(setAlias = 's') {
    return `EXISTS (
        SELECT 1
        FROM \`${T.ITEM_COMBO_MEMBERS}\` mk
        LEFT JOIN \`${T.ITEMS}\` ik ON ik.item_id = mk.item_id
        WHERE mk.combo_set_id = ${setAlias}.combo_set_id
          AND COALESCE(ik.type, '') <> 'Card'
    )`;
}

async function loadMembersForSets(setIds) {
    if (!setIds.length) return new Map();
    const placeholders = setIds.map(() => '?').join(', ');
    const rows = await query(
        `SELECT
            m.combo_set_id,
            m.item_id,
            m.aegis_name,
            m.\`index\` AS member_index,
            i.type AS item_type,
            i.display_name,
            i.name AS item_name
         FROM \`${T.ITEM_COMBO_MEMBERS}\` m
         LEFT JOIN \`${T.ITEMS}\` i ON i.item_id = m.item_id
         WHERE m.combo_set_id IN (${placeholders})
         ORDER BY m.\`index\` ASC, m.item_id ASC`,
        setIds
    );
    const bySet = new Map();
    for (const row of rows) {
        if (!bySet.has(row.combo_set_id)) bySet.set(row.combo_set_id, []);
        bySet.get(row.combo_set_id).push(mapMember(row));
    }
    return bySet;
}

export async function getComboMeta() {
    const [cardRow] = await query(
        `SELECT COUNT(*) AS count
         FROM \`${T.ITEM_COMBO_SETS}\` s
         WHERE ${cardKindExistsSql('s')}`
    );
    const [equipRow] = await query(
        `SELECT COUNT(*) AS count
         FROM \`${T.ITEM_COMBO_SETS}\` s
         WHERE ${equipmentKindExistsSql('s')}`
    );
    const [groupRow] = await query(
        `SELECT COUNT(*) AS count FROM \`${T.ITEM_COMBO_GROUPS}\``
    );
    return {
        kinds: {
            card: Number(cardRow?.count) || 0,
            equipment: Number(equipRow?.count) || 0
        },
        groupCount: Number(groupRow?.count) || 0
    };
}

export async function searchCombos(params) {
    const { page, limit, offset } = parsePagination(params);
    const q = typeof params.q === 'string' ? params.q.trim() : '';
    const kind = String(params.kind || '').toLowerCase();

    if (kind !== 'card' && kind !== 'equipment') {
        const err = new Error('Parámetro kind inválido (usa card o equipment)');
        err.status = 400;
        throw err;
    }

    const conditions = [];
    const values = [];

    if (kind === 'card') {
        conditions.push(cardKindExistsSql('s'));
    } else {
        conditions.push(equipmentKindExistsSql('s'));
    }

    if (q) {
        if (/^\d+$/.test(q)) {
            const itemId = parseInt(q, 10);
            conditions.push(`EXISTS (
                SELECT 1 FROM \`${T.ITEM_COMBO_MEMBERS}\` mq
                WHERE mq.combo_set_id = s.combo_set_id AND mq.item_id = ?
            )`);
            values.push(itemId);
        } else {
            const displayIds = findItemIdsByDisplayName(q, 200);
            const memberMatch = buildTokenMatchClause('mq', [
                'mq.aegis_name',
                'COALESCE(iq.display_name, \'\')',
                'COALESCE(iq.name, \'\')'
            ], q);
            const scriptMatch = buildTokenMatchClause('g', ['g.script_body', 'g.combo_group_id'], q);
            const orParts = [];
            if (memberMatch) {
                orParts.push(`EXISTS (
                    SELECT 1 FROM \`${T.ITEM_COMBO_MEMBERS}\` mq
                    LEFT JOIN \`${T.ITEMS}\` iq ON iq.item_id = mq.item_id
                    WHERE mq.combo_set_id = s.combo_set_id AND (${memberMatch.clause})
                )`);
                values.push(...memberMatch.values);
            }
            if (scriptMatch) {
                orParts.push(`(${scriptMatch.clause})`);
                values.push(...scriptMatch.values);
            }
            if (displayIds.length) {
                const placeholders = displayIds.map(() => '?').join(', ');
                orParts.push(`EXISTS (
                    SELECT 1 FROM \`${T.ITEM_COMBO_MEMBERS}\` mq
                    WHERE mq.combo_set_id = s.combo_set_id AND mq.item_id IN (${placeholders})
                )`);
                values.push(...displayIds);
            }
            if (orParts.length) {
                conditions.push(`(${orParts.join(' OR ')})`);
            }
        }
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    const countRows = await query(
        `SELECT COUNT(*) AS total
         FROM \`${T.ITEM_COMBO_SETS}\` s
         INNER JOIN \`${T.ITEM_COMBO_GROUPS}\` g ON g.combo_group_id = s.combo_group_id
         ${where}`,
        values
    );
    const total = Number(countRows[0]?.total) || 0;

    const rows = await query(
        `SELECT
            s.combo_set_id,
            s.combo_group_id,
            s.\`index\` AS set_index,
            s.member_count,
            g.script_body,
            g.parsed_effects,
            g.parse_status,
            g.set_count
         FROM \`${T.ITEM_COMBO_SETS}\` s
         INNER JOIN \`${T.ITEM_COMBO_GROUPS}\` g ON g.combo_group_id = s.combo_group_id
         ${where}
         ORDER BY s.member_count DESC, s.combo_set_id ASC
         LIMIT ? OFFSET ?`,
        [...values, limit, offset]
    );

    const membersBySet = await loadMembersForSets(rows.map((row) => row.combo_set_id));
    const results = rows.map((row) =>
        mapSetSummary(row, membersBySet.get(row.combo_set_id) || [])
    );

    return { total, page, limit, results };
}

export async function getComboById(rawId) {
    const id = clean(rawId);
    if (!id) return null;

    const groupRows = await query(
        `SELECT combo_group_id, script_body, parsed_effects, parse_status, set_count, source_file
         FROM \`${T.ITEM_COMBO_GROUPS}\`
         WHERE combo_group_id = ?
         LIMIT 1`,
        [id]
    );

    if (groupRows.length) {
        const group = groupRows[0];
        const setRows = await query(
            `SELECT combo_set_id, combo_group_id, \`index\` AS set_index, member_count
             FROM \`${T.ITEM_COMBO_SETS}\`
             WHERE combo_group_id = ?
             ORDER BY \`index\` ASC, combo_set_id ASC`,
            [id]
        );
        const membersBySet = await loadMembersForSets(setRows.map((row) => row.combo_set_id));
        return {
            groupId: clean(group.combo_group_id),
            scriptBody: clean(group.script_body),
            parsedEffects: parseJsonColumn(group.parsed_effects, []),
            parseStatus: clean(group.parse_status),
            setCount: num(group.set_count),
            sourceFile: clean(group.source_file),
            sets: setRows.map((row) => ({
                setId: clean(row.combo_set_id),
                index: num(row.set_index),
                memberCount: num(row.member_count),
                members: membersBySet.get(row.combo_set_id) || []
            }))
        };
    }

    const setRows = await query(
        `SELECT
            s.combo_set_id,
            s.combo_group_id,
            s.\`index\` AS set_index,
            s.member_count,
            g.script_body,
            g.parsed_effects,
            g.parse_status,
            g.set_count,
            g.source_file
         FROM \`${T.ITEM_COMBO_SETS}\` s
         INNER JOIN \`${T.ITEM_COMBO_GROUPS}\` g ON g.combo_group_id = s.combo_group_id
         WHERE s.combo_set_id = ?
         LIMIT 1`,
        [id]
    );
    if (!setRows.length) return null;

    const row = setRows[0];
    const membersBySet = await loadMembersForSets([row.combo_set_id]);
    return {
        ...mapSetSummary(row, membersBySet.get(row.combo_set_id) || []),
        sourceFile: clean(row.source_file)
    };
}
