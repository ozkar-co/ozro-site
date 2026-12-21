/**
 * NPC queries against ozro_npcs (+ shops / functions / quests / rewards / teachers).
 */
import { query } from '../../services/mariadb.js';
import {
    OZRO_PREFIX,
    mapAccessibleSql,
    parsePagination,
    parseJsonColumn
} from './gameDb.js';
import { buildTokenMatchClause } from './textSearch.js';
import { getItemDisplayName } from './itemInfo.js';

const NPCS = `${OZRO_PREFIX}npcs`;
const MAPS = `${OZRO_PREFIX}maps`;
const NPC_FUNCTIONS = `${OZRO_PREFIX}npc_functions`;
const NPC_SHOPS = `${OZRO_PREFIX}npc_shops`;
const NPC_SHOP_ITEMS = `${OZRO_PREFIX}npc_shop_items`;
const NPC_SHOP_LINKS = `${OZRO_PREFIX}npc_shop_links`;
const NPC_SHOP_LINK_SHOPS = `${OZRO_PREFIX}npc_shop_link_shops`;
const NPC_QUESTS = `${OZRO_PREFIX}npc_quests`;
const QUEST_GROUP_NPCS = `${OZRO_PREFIX}quest_group_npcs`;
const QUEST_GROUPS = `${OZRO_PREFIX}quest_groups`;
const NPC_SCRIPT_REWARDS = `${OZRO_PREFIX}npc_script_rewards`;
const QUESTS = `${OZRO_PREFIX}quests`;
const SKILL_TEACHERS = `${OZRO_PREFIX}skill_teachers`;
const SKILLS = `${OZRO_PREFIX}skills`;
const ITEMS = `${OZRO_PREFIX}items`;
const BARTERS = `${OZRO_PREFIX}barters`;
const BARTER_ITEMS = `${OZRO_PREFIX}barter_items`;
const BARTER_REQUIRED = `${OZRO_PREFIX}barter_required_items`;

const SHOP_ITEM_LIMIT = 80;
/** Dummy callshop used so the player can sell to the NPC. */
const SELL_SHOP_NAMES = new Set(['Selling_Items']);
const QUEST_LIMIT = 40;
const REWARD_LIMIT = 40;
const TEACHER_LIMIT = 30;
const LINK_LIMIT = 20;

function num(value) {
    if (value == null || value === '') return null;
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
}

function cleanName(value) {
    if (value == null) return null;
    const text = String(value).trim();
    return text || null;
}

function mapNpcSummary(row) {
    return {
        id: row.npc_id,
        name: cleanName(row.display_name) || cleanName(row.name) || row.npc_id,
        nameRaw: cleanName(row.name),
        type: row.npc_type || null,
        mapId: row.map_id || null,
        x: num(row.x),
        y: num(row.y),
        spriteStem: row.sprite_stem || null,
        hasSprite: row.has_sprite == null ? null : Boolean(row.has_sprite),
        scriptPath: row.script_path || null,
        shopCount: Number(row.shop_count) || 0,
        functionCount: Number(row.function_count) || 0,
        questCount: Number(row.quest_count) || 0,
        rewardCount: Number(row.reward_count) || 0,
        teacherCount: Number(row.teacher_count) || 0,
        shopLinkCount: Number(row.shop_link_count) || 0
    };
}

function parseCsvParam(value) {
    if (typeof value !== 'string') return [];
    return value.split(',').map((part) => part.trim()).filter(Boolean);
}

function parseBoolFlag(value) {
    if (value === true || value === 1 || value === '1' || value === 'true') return true;
    if (value === false || value === 0 || value === '0' || value === 'false') return false;
    return null;
}

const FUNCTION_COUNT_SQL = `(SELECT COUNT(*) FROM \`${NPC_FUNCTIONS}\` f
    WHERE f.npc_id = n.npc_id AND f.function_name <> 'pending')`;
/** Direct shops, callshop inventories, barters, and the same set inherited by duplicates. */
function npcHasShopSql(alias) {
    return `(
        EXISTS (SELECT 1 FROM \`${NPC_SHOPS}\` s WHERE s.npc_id = ${alias}.npc_id)
        OR EXISTS (
            SELECT 1
            FROM \`${NPC_SHOP_LINKS}\` l
            INNER JOIN \`${NPC_SHOP_LINK_SHOPS}\` ls ON ls.link_id = l.link_id
            INNER JOIN \`${NPC_SHOPS}\` s ON s.shop_id = ls.shop_id
            WHERE l.caller_npc_id = ${alias}.npc_id
              AND s.shop_name <> 'Selling_Items'
        )
        OR EXISTS (
            SELECT 1
            FROM \`${NPC_SHOP_LINKS}\` l
            INNER JOIN \`${BARTERS}\` b ON b.barter_name = l.target_name
            WHERE l.caller_npc_id = ${alias}.npc_id
        )
    )`;
}

const HAS_SHOP_SQL = `(
    ${npcHasShopSql('n')}
    OR (
        n.duplicate_of IS NOT NULL
        AND EXISTS (
            SELECT 1 FROM \`${NPCS}\` p
            WHERE (p.name = n.duplicate_of OR p.npc_id = n.duplicate_of)
              AND ${npcHasShopSql('p')}
        )
    )
)`;

function npcShopCountSql(alias) {
    return `(
        (SELECT COUNT(*) FROM \`${NPC_SHOPS}\` s WHERE s.npc_id = ${alias}.npc_id)
        + (
            SELECT COUNT(DISTINCT ls.shop_id)
            FROM \`${NPC_SHOP_LINKS}\` l
            INNER JOIN \`${NPC_SHOP_LINK_SHOPS}\` ls ON ls.link_id = l.link_id
            INNER JOIN \`${NPC_SHOPS}\` s ON s.shop_id = ls.shop_id
            WHERE l.caller_npc_id = ${alias}.npc_id
              AND s.shop_name <> 'Selling_Items'
        )
        + (
            SELECT COUNT(DISTINCT b.barter_id)
            FROM \`${NPC_SHOP_LINKS}\` l
            INNER JOIN \`${BARTERS}\` b ON b.barter_name = l.target_name
            WHERE l.caller_npc_id = ${alias}.npc_id
        )
    )`;
}

const SHOP_COUNT_SQL = `(
    ${npcShopCountSql('n')}
    + CASE
        WHEN n.duplicate_of IS NULL THEN 0
        ELSE COALESCE((
            SELECT ${npcShopCountSql('p')}
            FROM \`${NPCS}\` p
            WHERE p.name = n.duplicate_of OR p.npc_id = n.duplicate_of
            LIMIT 1
        ), 0)
      END
)`;
const QUEST_COUNT_SQL = `(
    (SELECT COUNT(*) FROM \`${QUEST_GROUP_NPCS}\` qg WHERE qg.npc_id = n.npc_id)
    + CASE
        WHEN EXISTS (
            SELECT 1 FROM \`${QUEST_GROUP_NPCS}\` qg2 WHERE qg2.npc_id = n.npc_id
        ) THEN 0
        ELSE (
            SELECT COUNT(*) FROM \`${NPC_QUESTS}\` q WHERE q.npc_id = n.npc_id
        )
      END
)`;
const REWARD_COUNT_SQL = `(SELECT COUNT(*) FROM \`${NPC_SCRIPT_REWARDS}\` r WHERE r.npc_id = n.npc_id)`;
const TEACHER_COUNT_SQL = `(SELECT COUNT(*) FROM \`${SKILL_TEACHERS}\` t WHERE t.npc_id = n.npc_id)`;
const SHOP_LINK_COUNT_SQL = `(
    (SELECT COUNT(*) FROM \`${NPC_SHOP_LINKS}\` l
      WHERE l.caller_npc_id = n.npc_id
        AND COALESCE(l.target_name, '') <> 'Selling_Items')
    + CASE
        WHEN n.duplicate_of IS NULL THEN 0
        ELSE COALESCE((
            SELECT COUNT(*)
            FROM \`${NPC_SHOP_LINKS}\` l
            INNER JOIN \`${NPCS}\` p ON p.npc_id = l.caller_npc_id
            WHERE (p.name = n.duplicate_of OR p.npc_id = n.duplicate_of)
              AND COALESCE(l.target_name, '') <> 'Selling_Items'
        ), 0)
      END
)`;

export async function searchNpcs(params) {
    const { page, limit, offset } = parsePagination(params);
    const q = typeof params.q === 'string' ? params.q.trim() : '';
    const types = parseCsvParam(params.type);
    const hasShop = parseBoolFlag(params.hasShop);
    const hasSprite = parseBoolFlag(params.hasSprite);
    const hasReward = parseBoolFlag(params.hasReward);
    const hasQuest = parseBoolFlag(params.hasQuest);
    const accessible = parseBoolFlag(params.accessible);
    const conditions = [];
    const values = [];

    if (types.length === 1) {
        conditions.push('n.npc_type = ?');
        values.push(types[0]);
    } else if (types.length > 1) {
        conditions.push(`n.npc_type IN (${types.map(() => '?').join(', ')})`);
        values.push(...types);
    }

    if (hasShop === true) {
        conditions.push(HAS_SHOP_SQL);
    } else if (hasShop === false) {
        conditions.push(`NOT ${HAS_SHOP_SQL}`);
    }

    if (hasReward === true) {
        conditions.push(
            `EXISTS (SELECT 1 FROM \`${NPC_SCRIPT_REWARDS}\` r WHERE r.npc_id = n.npc_id)`
        );
    } else if (hasReward === false) {
        conditions.push(
            `NOT EXISTS (SELECT 1 FROM \`${NPC_SCRIPT_REWARDS}\` r WHERE r.npc_id = n.npc_id)`
        );
    }

    if (hasQuest === true) {
        conditions.push(
            `EXISTS (SELECT 1 FROM \`${NPC_QUESTS}\` q WHERE q.npc_id = n.npc_id)`
        );
    } else if (hasQuest === false) {
        conditions.push(
            `NOT EXISTS (SELECT 1 FROM \`${NPC_QUESTS}\` q WHERE q.npc_id = n.npc_id)`
        );
    }

    if (hasSprite === true) {
        conditions.push('COALESCE(n.has_sprite, 0) = 1');
    } else if (hasSprite === false) {
        conditions.push('COALESCE(n.has_sprite, 0) = 0');
    }

    // NPC accessible ⇔ its map is traditionally reachable (Dijkstra / hubs).
    if (accessible === true) {
        conditions.push(
            `EXISTS (
                SELECT 1 FROM \`${MAPS}\` m
                WHERE m.map_id = n.map_id
                  AND ${mapAccessibleSql('m')}
            )`
        );
    } else if (accessible === false) {
        conditions.push(
            `(
                n.map_id IS NULL
                OR NOT EXISTS (
                    SELECT 1 FROM \`${MAPS}\` m
                    WHERE m.map_id = n.map_id
                      AND ${mapAccessibleSql('m')}
                )
            )`
        );
    }

    if (q) {
        if (/^npc_[0-9a-f]+$/i.test(q)) {
            conditions.push('n.npc_id = ?');
            values.push(q);
        } else {
            const match = buildTokenMatchClause(
                'n',
                ['n.name', 'n.display_name', 'n.map_id', 'n.npc_id', 'n.sprite_stem'],
                q
            );
            if (match) {
                conditions.push(match.clause);
                values.push(...match.values);
            }
        }
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const orderSql = 'n.name ASC, n.npc_id ASC';

    const [countRows, rows] = await Promise.all([
        query(
            `SELECT COUNT(*) AS total FROM \`${NPCS}\` n ${whereClause}`,
            values
        ),
        query(
            `SELECT n.npc_id, n.name, n.display_name, n.npc_type, n.map_id, n.x, n.y,
                    n.sprite_stem, n.has_sprite, n.script_path,
                    ${SHOP_COUNT_SQL} AS shop_count,
                    ${FUNCTION_COUNT_SQL} AS function_count,
                    ${QUEST_COUNT_SQL} AS quest_count,
                    ${REWARD_COUNT_SQL} AS reward_count,
                    ${TEACHER_COUNT_SQL} AS teacher_count,
                    ${SHOP_LINK_COUNT_SQL} AS shop_link_count
             FROM \`${NPCS}\` n
             ${whereClause}
             ORDER BY ${orderSql}
             LIMIT ? OFFSET ?`,
            [...values, limit, offset]
        )
    ]);

    return {
        total: Number(countRows[0]?.total) || 0,
        page,
        limit,
        results: rows.map(mapNpcSummary)
    };
}

function placeholders(count) {
    return Array.from({ length: count }, () => '?').join(', ');
}

function itemLabel(itemId, itemName, aegisName) {
    return getItemDisplayName(itemId)
        || cleanName(itemName)
        || cleanName(aegisName)
        || (itemId != null ? `#${itemId}` : 'Item');
}

async function loadShopOwnerIds(npcId, duplicateOf) {
    const ids = [npcId];
    if (!duplicateOf) return ids;
    const parents = await query(
        `SELECT npc_id
         FROM \`${NPCS}\`
         WHERE name = ? OR npc_id = ?
         LIMIT 5`,
        [duplicateOf, duplicateOf]
    );
    for (const row of parents) {
        if (row.npc_id && !ids.includes(row.npc_id)) ids.push(row.npc_id);
    }
    return ids;
}

async function loadShopsForNpc(npcId, duplicateOf) {
    const ownerIds = await loadShopOwnerIds(npcId, duplicateOf);
    const ownerPlaceholders = placeholders(ownerIds.length);

    const [directShops, shopLinks] = await Promise.all([
        query(
            `SELECT shop_id, shop_name, shop_type, map_id, x, y, item_count, currency, sprite, npc_id
             FROM \`${NPC_SHOPS}\`
             WHERE npc_id IN (${ownerPlaceholders})
             ORDER BY shop_name ASC
             LIMIT 30`,
            ownerIds
        ),
        query(
            `SELECT l.link_id, l.target_name, l.item_count, l.resolve_status,
                    l.script_path, l.script_line, l.is_runtime,
                    ls.shop_id, s.shop_name, s.shop_type, s.npc_id AS shop_npc_id,
                    s.map_id, s.x, s.y, s.item_count AS shop_item_count, s.currency, s.sprite
             FROM \`${NPC_SHOP_LINKS}\` l
             LEFT JOIN \`${NPC_SHOP_LINK_SHOPS}\` ls ON ls.link_id = l.link_id
             LEFT JOIN \`${NPC_SHOPS}\` s ON s.shop_id = ls.shop_id
             WHERE l.caller_npc_id IN (${ownerPlaceholders})
             ORDER BY l.target_name ASC, ls.shop_id ASC
             LIMIT ?`,
            [...ownerIds, LINK_LIMIT]
        )
    ]);

    const shopsById = new Map();
    const addShop = (shop) => {
        if (!shop?.shop_id || shopsById.has(shop.shop_id)) return;
        if (SELL_SHOP_NAMES.has(shop.shop_name)) return;
        shopsById.set(shop.shop_id, shop);
    };
    for (const shop of directShops) addShop(shop);
    for (const row of shopLinks) {
        if (!row.shop_id) continue;
        addShop({
            shop_id: row.shop_id,
            shop_name: row.shop_name,
            shop_type: row.shop_type,
            map_id: row.map_id,
            x: row.x,
            y: row.y,
            item_count: row.shop_item_count ?? row.item_count,
            currency: row.currency,
            sprite: row.sprite,
            npc_id: row.shop_npc_id
        });
    }

    const shopIds = [...shopsById.keys()];
    const shopItems = shopIds.length === 0
        ? []
        : await query(
            `SELECT i.shop_id, i.list_index, i.item_id, i.price, i.price_effective,
                    i.stock, i.price_source,
                    it.name AS item_name, it.aegis_name
             FROM \`${NPC_SHOP_ITEMS}\` i
             LEFT JOIN \`${ITEMS}\` it ON it.item_id = i.item_id
             WHERE i.shop_id IN (${placeholders(shopIds.length)})
             ORDER BY i.shop_id ASC, i.list_index ASC
             LIMIT ?`,
            [...shopIds, SHOP_ITEM_LIMIT]
        );
    const shopItemCountRows = shopIds.length === 0
        ? [{ total: 0 }]
        : await query(
            `SELECT COUNT(*) AS total
             FROM \`${NPC_SHOP_ITEMS}\` i
             WHERE i.shop_id IN (${placeholders(shopIds.length)})`,
            shopIds
        );

    const itemsByShop = new Map();
    for (const row of shopItems) {
        const list = itemsByShop.get(row.shop_id) || [];
        list.push({
            itemId: num(row.item_id),
            name: itemLabel(row.item_id, row.item_name, row.aegis_name),
            aegisName: cleanName(row.aegis_name),
            price: num(row.price_effective) ?? num(row.price),
            stock: num(row.stock),
            listIndex: num(row.list_index)
        });
        itemsByShop.set(row.shop_id, list);
    }

    const barterNames = [...new Set(
        shopLinks
            .map((row) => cleanName(row.target_name))
            .filter((name) => name && !shopsByIdHasName(shopsById, name))
    )];
    const barterShops = await loadBarterShops(barterNames);

    const shops = [
        ...[...shopsById.values()].map((shop) => ({
            shopId: shop.shop_id,
            shopName: cleanName(shop.shop_name) || shop.shop_id,
            shopType: shop.shop_type || null,
            mapId: shop.map_id || null,
            x: num(shop.x),
            y: num(shop.y),
            itemCount: num(shop.item_count),
            currency: shop.currency || null,
            sprite: shop.sprite || null,
            items: itemsByShop.get(shop.shop_id) || []
        })),
        ...barterShops
    ];

    const linksById = new Map();
    for (const row of shopLinks) {
        if (SELL_SHOP_NAMES.has(row.target_name) || SELL_SHOP_NAMES.has(row.shop_name)) continue;
        const existing = linksById.get(row.link_id) || {
            linkId: row.link_id,
            targetName: cleanName(row.target_name),
            itemCount: num(row.item_count),
            resolveStatus: row.resolve_status || null,
            isRuntime: row.is_runtime == null ? null : Boolean(row.is_runtime),
            scriptPath: row.script_path || null,
            scriptLine: num(row.script_line),
            shops: []
        };
        if (row.shop_id && !SELL_SHOP_NAMES.has(row.shop_name)) {
            existing.shops.push({
                shopId: row.shop_id,
                shopName: cleanName(row.shop_name) || row.shop_id,
                shopType: row.shop_type || null,
                shopNpcId: row.shop_npc_id || null
            });
        }
        linksById.set(row.link_id, existing);
    }

    const shopItemTotal = (Number(shopItemCountRows[0]?.total) || shopItems.length)
        + barterShops.reduce((sum, shop) => sum + (shop.itemCount || shop.items.length), 0);

    return {
        shops,
        shopLinks: [...linksById.values()],
        shopItemTotal,
        shopCount: shops.length
    };
}

function shopsByIdHasName(shopsById, name) {
    for (const shop of shopsById.values()) {
        if (shop.shop_name === name) return true;
    }
    return false;
}

async function loadBarterShops(barterNames) {
    if (barterNames.length === 0) return [];
    const barters = await query(
        `SELECT barter_id, barter_name
         FROM \`${BARTERS}\`
         WHERE barter_name IN (${placeholders(barterNames.length)})
         ORDER BY barter_name ASC`,
        barterNames
    );
    if (barters.length === 0) return [];

    const barterIds = barters.map((row) => row.barter_id);
    const items = await query(
        `SELECT i.barter_id, i.barter_item_id, i.\`index\`, i.item_id, i.stock, i.zeny,
                it.name AS item_name, it.aegis_name
         FROM \`${BARTER_ITEMS}\` i
         LEFT JOIN \`${ITEMS}\` it ON it.item_id = i.item_id
         WHERE i.barter_id IN (${placeholders(barterIds.length)})
         ORDER BY i.barter_id ASC, i.\`index\` ASC
         LIMIT ?`,
        [...barterIds, SHOP_ITEM_LIMIT]
    );
    const itemIds = items.map((row) => row.barter_item_id).filter(Boolean);
    const requiredRows = itemIds.length === 0
        ? []
        : await query(
            `SELECT r.barter_item_id, r.item_id, r.amount, it.name AS item_name, it.aegis_name
             FROM \`${BARTER_REQUIRED}\` r
             LEFT JOIN \`${ITEMS}\` it ON it.item_id = r.item_id
             WHERE r.barter_item_id IN (${placeholders(itemIds.length)})
             ORDER BY r.req_index ASC`,
            itemIds
        );
    const requiredByItem = new Map();
    for (const row of requiredRows) {
        const list = requiredByItem.get(row.barter_item_id) || [];
        list.push({
            id: num(row.item_id),
            name: itemLabel(row.item_id, row.item_name, row.aegis_name),
            amount: num(row.amount) ?? 1
        });
        requiredByItem.set(row.barter_item_id, list);
    }

    const itemsByBarter = new Map();
    for (const row of items) {
        const list = itemsByBarter.get(row.barter_id) || [];
        list.push({
            itemId: num(row.item_id),
            name: itemLabel(row.item_id, row.item_name, row.aegis_name),
            aegisName: cleanName(row.aegis_name),
            price: num(row.zeny),
            stock: num(row.stock),
            listIndex: num(row.index),
            requires: requiredByItem.get(row.barter_item_id) || []
        });
        itemsByBarter.set(row.barter_id, list);
    }

    return barters.map((barter) => {
        const shopItems = itemsByBarter.get(barter.barter_id) || [];
        return {
            shopId: barter.barter_id,
            shopName: cleanName(barter.barter_name) || barter.barter_id,
            shopType: 'barter',
            mapId: null,
            x: null,
            y: null,
            itemCount: shopItems.length,
            currency: 'barter',
            sprite: null,
            items: shopItems
        };
    });
}

export async function getNpcById(npcId) {
    const id = String(npcId || '').trim();
    if (!id) return null;

    const rows = await query(
        `SELECT n.npc_id, n.name, n.display_name, n.npc_type, n.map_id, n.x, n.y,
                n.sprite_stem, n.has_sprite, n.script_path, n.script_line, n.facing,
                n.duplicate_of, n.client, n.script_analysis,
                ${SHOP_COUNT_SQL} AS shop_count,
                ${FUNCTION_COUNT_SQL} AS function_count,
                ${QUEST_COUNT_SQL} AS quest_count,
                ${REWARD_COUNT_SQL} AS reward_count,
                ${TEACHER_COUNT_SQL} AS teacher_count,
                ${SHOP_LINK_COUNT_SQL} AS shop_link_count
         FROM \`${NPCS}\` n
         WHERE n.npc_id = ?
         LIMIT 1`,
        [id]
    );
    if (rows.length === 0) return null;

    const base = mapNpcSummary(rows[0]);
    const [
        shopPayload,
        functions,
        quests,
        rewards,
        teachers
    ] = await Promise.all([
        loadShopsForNpc(id, rows[0].duplicate_of),
        query(
            `SELECT function_name
             FROM \`${NPC_FUNCTIONS}\`
             WHERE npc_id = ? AND function_name <> 'pending'
             ORDER BY function_name ASC
             LIMIT 40`,
            [id]
        ),
        query(
            `SELECT gn.link_id, gn.group_id, gn.reasons, gn.primary_reason,
                    gn.script_path, gn.script_line,
                    g.display_title, g.member_count
             FROM \`${QUEST_GROUP_NPCS}\` gn
             LEFT JOIN \`${QUEST_GROUPS}\` g ON g.group_id = gn.group_id
             WHERE gn.npc_id = ?
             ORDER BY
                CASE gn.primary_reason WHEN 'same_id' THEN 0 ELSE 1 END,
                COALESCE(g.display_title, gn.group_id) ASC
             LIMIT ?`,
            [id, QUEST_LIMIT]
        ),
        query(
            `SELECT r.npc_script_reward_id, r.item_id, r.quantity, r.refine,
                    r.delivery_kind, r.acquisition_type, r.script_path, r.script_line,
                    it.name AS item_name, it.aegis_name
             FROM \`${NPC_SCRIPT_REWARDS}\` r
             LEFT JOIN \`${ITEMS}\` it ON it.item_id = r.item_id
             WHERE r.npc_id = ?
             ORDER BY r.item_id ASC
             LIMIT ?`,
            [id, REWARD_LIMIT]
        ),
        query(
            `SELECT t.skill_teacher_id, t.skill_id, t.skill_aegis_name, t.grant_kind,
                    t.map_id, t.x, t.y, t.script_path, t.script_line,
                    sk.aegis_name AS skill_aegis, sk.description AS skill_description
             FROM \`${SKILL_TEACHERS}\` t
             LEFT JOIN \`${SKILLS}\` sk ON sk.skill_id = t.skill_id
             WHERE t.npc_id = ?
             ORDER BY t.skill_id ASC
             LIMIT ?`,
            [id, TEACHER_LIMIT]
        )
    ]);

    let questPayload = quests.map((row) => {
        const reasons = (() => {
            const value = parseJsonColumn(row.reasons, null);
            if (!Array.isArray(value)) return [];
            return value.map((r) => cleanName(r)).filter(Boolean);
        })();
        return {
            linkId: row.link_id,
            groupId: cleanName(row.group_id),
            memberCount: num(row.member_count),
            title: cleanName(row.display_title) || cleanName(row.group_id),
            reasons,
            primaryReason: cleanName(row.primary_reason),
            scriptPath: row.script_path || null,
            scriptLine: num(row.script_line)
        };
    });

    if (questPayload.length === 0) {
        const legacy = await query(
            `SELECT nq.link_id, nq.quest_id, nq.role, nq.script_path, nq.script_line,
                    q.title AS quest_title
             FROM \`${NPC_QUESTS}\` nq
             LEFT JOIN \`${QUESTS}\` q ON q.quest_id = nq.quest_id
             WHERE nq.npc_id = ?
             ORDER BY nq.quest_id ASC
             LIMIT ?`,
            [id, QUEST_LIMIT]
        );
        questPayload = legacy.map((row) => ({
            linkId: row.link_id,
            groupId: row.quest_id != null ? `qg_${row.quest_id}` : null,
            memberCount: 1,
            questId: num(row.quest_id),
            title: cleanName(row.quest_title)
                || (row.quest_id != null ? `Quest #${row.quest_id}` : null),
            reasons: ['same_id'],
            primaryReason: 'same_id',
            role: row.role || null,
            scriptPath: row.script_path || null,
            scriptLine: num(row.script_line)
        }));
    }

    return {
        ...base,
        shopCount: shopPayload.shopCount,
        facing: num(rows[0].facing),
        scriptLine: num(rows[0].script_line),
        duplicateOf: rows[0].duplicate_of || null,
        client: parseJsonColumn(rows[0].client, null),
        shops: shopPayload.shops,
        functions: functions.map((row) => row.function_name).filter(Boolean),
        quests: questPayload,
        rewards: rewards.map((row) => ({
            rewardId: row.npc_script_reward_id,
            itemId: num(row.item_id),
            name: getItemDisplayName(row.item_id) || cleanName(row.item_name) || cleanName(row.aegis_name) || `#${row.item_id}`,
            aegisName: cleanName(row.aegis_name),
            quantity: num(row.quantity),
            refine: num(row.refine),
            deliveryKind: row.delivery_kind || null,
            acquisitionType: row.acquisition_type || null
        })),
        teachers: teachers.map((row) => ({
            teacherId: row.skill_teacher_id,
            skillId: num(row.skill_id),
            skillName: cleanName(row.skill_description)
                || cleanName(row.skill_aegis)
                || cleanName(row.skill_aegis_name)
                || (row.skill_id != null ? `Skill #${row.skill_id}` : null),
            skillAegis: cleanName(row.skill_aegis) || cleanName(row.skill_aegis_name),
            grantKind: row.grant_kind || null,
            mapId: row.map_id || null,
            x: num(row.x),
            y: num(row.y)
        })),
        shopLinks: shopPayload.shopLinks,
        shopItemTotal: shopPayload.shopItemTotal,
        questTotal: Number(rows[0].quest_count) || questPayload.length,
        rewardTotal: Number(rows[0].reward_count) || rewards.length,
        teacherTotal: Number(rows[0].teacher_count) || teachers.length,
        shopLinkTotal: Number(rows[0].shop_link_count) || shopPayload.shopLinks.length
    };
}

export async function getNpcMeta() {
    const rows = await query(
        `SELECT DISTINCT npc_type AS value
         FROM \`${NPCS}\`
         WHERE COALESCE(npc_type, '') <> ''
         ORDER BY npc_type`
    );
    return {
        types: rows.map((row) => row.value).filter(Boolean)
    };
}
