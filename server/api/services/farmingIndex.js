/**
 * Farming calculator index — NPC-sell zeny for farm throughput;
 * market estimate P = R × S^α from acq_items (on the fly, no utility).
 */
import { query } from '../../services/mariadb.js';
import {
    T,
    isItemDataAvailable,
    isMobDataAvailable,
    isSpawnDataAvailable,
    parseBool,
    parseIntParam,
    parsePagination,
    chanceToPercent
} from './gameDb.js';
import {
    estimateMarketZeny,
    getAcqPricing,
    npcValue,
    PRICE_CAP,
    PRICE_SCALE,
    PRICE_SCARCITY_ALPHA
} from './itemValue.js';
import { getItemDisplayName } from './itemInfo.js';
import {
    loadLevelPenaltyFromDb,
    penaltyRate as lookupPenaltyRate
} from './levelPenalty.js';
import { getWorldviewMapNames } from './worldviewQuery.js';

const FARM_SPAWN_TYPES = ['permanent'];
const FARM_PACK_MIN_AMOUNT = 5;

let ready = false;
let mobs = [];
let mobById = new Map();
let maps = [];
let mapByName = new Map();
let penaltyData = null;

function num(value, fallback = 0) {
    const n = Number(value);
    return Number.isFinite(n) ? n : fallback;
}

function penaltyRate(type, levelDifference) {
    return lookupPenaltyRate(penaltyData, type, levelDifference);
}

function mapNameFor(mapId) {
    return mapByName.get(mapId) || mapId;
}

function accessLabel(hops, reachable, questGated) {
    if (!reachable) return questGated ? 'Quest/gated' : 'Sin ruta';
    if (hops == null) return '—';
    if (hops === 0) return 'Hub';
    if (hops === 1) return 'Acceso directo';
    if (hops === 2) return '2 saltos';
    if (hops === 3) return '3 saltos';
    return `${hops} saltos`;
}

function buildDrop(dropRow, item) {
    if (!item) return null;
    const sell = npcValue({
        id: item.item_id,
        sell_effective: item.sell_effective,
        price_sell: item.sell_effective ?? item.sell_base,
        buy_effective: item.buy_effective,
        price_buy: item.buy_effective ?? item.buy_base,
        trade_nosell: 0
    });
    if (sell <= 0) return null;

    const adjustedRate = num(dropRow.chance_effective);
    if (adjustedRate <= 0) return null;

    const expected = (adjustedRate / 10000) * sell;
    if (expected <= 0) return null;

    const dropType = String(dropRow.drop_category || 'normal').toLowerCase().includes('mvp')
        ? 'mvp'
        : 'normal';

    const acq = getAcqPricing(item.item_id);
    const marketEstimate = acq
        ? acq.marketEstimate ??
          estimateMarketZeny(acq.pricingHours, acq.scarcityFactor)
        : null;

    return {
        id: Number(item.item_id),
        name: getItemDisplayName(item.item_id) ?? item.name ?? item.aegis_name,
        nameAegis: item.aegis_name || null,
        type: dropType,
        chancePercent: chanceToPercent(adjustedRate, dropRow.rate_unit),
        sell,
        valueSource: 'npc',
        expected,
        expectedBase: expected,
        pricingHours: acq?.pricingHours ?? null,
        replacementZeny: acq?.replacementZeny ?? null,
        scarcityFactor: acq?.scarcityFactor ?? null,
        marketEstimate,
        priceScale: PRICE_SCALE,
        priceScarcityAlpha: PRICE_SCARCITY_ALPHA,
        priceCap: PRICE_CAP
    };
}

function decorateMob(mob, level, applyPenalty) {
    if (!applyPenalty || !level || !Number.isFinite(level)) {
        return {
            ...mob,
            zenyPerKill: mob.zenyPerKillBase,
            zenyPerHour: mob.zenyPerHourBase,
            // aliases for older consumers
            mzw: mob.zenyPerKillBase,
            mzwBase: mob.zenyPerKillBase,
            mzwNormal: mob.zenyPerKillNormal,
            mzwMvp: mob.zenyPerKillMvp,
            zenyPerHp: mob.hp > 0 ? mob.zenyPerKillBase / mob.hp : 0,
            zenyPerHpBase: mob.hp > 0 ? mob.zenyPerKillBase / mob.hp : 0,
            penaltyRate: 100,
            drops: mob.drops.map((drop) => ({ ...drop, expected: drop.expectedBase }))
        };
    }

    const rate = mob.fixedDrop ? 100 : penaltyRate('drop', mob.level - level);
    const factor = rate / 100;
    const zenyPerKill = mob.zenyPerKillNormal * factor + mob.zenyPerKillMvp;
    const zenyPerHour = mob.killsPerHour != null ? zenyPerKill * mob.killsPerHour : null;
    return {
        ...mob,
        zenyPerKill,
        zenyPerHour,
        mzw: zenyPerKill,
        mzwBase: mob.zenyPerKillBase,
        mzwNormal: mob.zenyPerKillNormal,
        mzwMvp: mob.zenyPerKillMvp,
        zenyPerHp: mob.hp > 0 ? zenyPerKill / mob.hp : 0,
        zenyPerHpBase: mob.hp > 0 ? mob.zenyPerKillBase / mob.hp : 0,
        penaltyRate: rate,
        drops: mob.drops.map((drop) => ({
            ...drop,
            expected: drop.type === 'mvp' ? drop.expectedBase : drop.expectedBase * factor
        }))
    };
}

function bestAccessFromSpawns(spawnMaps) {
    let best = null;
    for (const spawn of spawnMaps) {
        if (spawn.accessHops == null && !spawn.accessReachable) continue;
        if (
            !best
            || (spawn.accessHops != null
                && (best.accessHops == null || spawn.accessHops < best.accessHops))
        ) {
            best = spawn;
        }
    }
    return best;
}

export function isFarmingReady() {
    return ready;
}

export async function initializeFarmingIndex() {
    ready = false;
    mobs = [];
    maps = [];
    mobById = new Map();
    mapByName = new Map();

    if (!isMobDataAvailable() || !isItemDataAvailable()) {
        return false;
    }

    penaltyData = await loadLevelPenaltyFromDb();

    try {
        mapByName = await getWorldviewMapNames();
    } catch (error) {
        console.warn(`No se pudo cargar nombres worldview: ${error.message}`);
        mapByName = new Map();
    }

    // Prefer map display names from ozro_maps when worldview misses them.
    try {
        const mapNameRows = await query(
            `SELECT map_id, display_name FROM \`${T.MAPS}\`
             WHERE display_name IS NOT NULL AND display_name != ''`
        );
        for (const row of mapNameRows) {
            if (!mapByName.has(row.map_id)) mapByName.set(row.map_id, row.display_name);
        }
    } catch {
        // optional
    }

    const hasAcq = await query(
        `SELECT COUNT(*) AS c FROM information_schema.tables
         WHERE table_schema = DATABASE() AND table_name = ?`,
        [T.ACQ_MOBS]
    ).then((rows) => Number(rows[0]?.c) > 0).catch(() => false);

    if (!hasAcq) {
        console.warn(`Falta ${T.ACQ_MOBS}: corre pipeline.py analyze acquisition && sync`);
        return false;
    }

    const [mobRows, acqMobRows, itemRows, dropRows, acqMapRows] = await Promise.all([
        query(
            `SELECT m.mob_id, m.aegis_name, m.name, m.level, m.hp_effective, m.hp_status,
                    m.base_exp_effective, m.job_exp_effective, m.mvp_exp_effective,
                    m.mob_class, m.is_mvp, m.modes_effective
             FROM \`${T.MOBS}\` m`
        ),
        query(`SELECT * FROM \`${T.ACQ_MOBS}\``),
        query(
            `SELECT i.item_id, i.aegis_name, i.name, i.type,
                    i.buy_effective, i.sell_effective, i.buy_base, i.sell_base
             FROM \`${T.ITEMS}\` i`
        ),
        query(
            `SELECT d.mob_id, d.item_id, d.drop_category, d.chance_effective, d.rate_unit
             FROM \`${T.MOB_DROPS}\` d
             WHERE d.is_map_bonus = 0`
        ),
        query(`SELECT * FROM \`${T.ACQ_MAPS}\``)
    ]);

    const acqMobById = new Map(acqMobRows.map((row) => [Number(row.mob_id), row]));
    const acqMapById = new Map(acqMapRows.map((row) => [row.map_id, row]));
    const itemById = new Map(itemRows.map((item) => [Number(item.item_id), item]));
    const dropsByMob = new Map();
    for (const drop of dropRows) {
        const mobId = Number(drop.mob_id);
        if (!dropsByMob.has(mobId)) dropsByMob.set(mobId, []);
        dropsByMob.get(mobId).push(drop);
    }

    const spawnsByMob = new Map();
    const spawnRows = [];

    if (isSpawnDataAvailable()) {
        const rows = await query(
            `SELECT s.mob_id, s.map_id AS map,
                    SUM(COALESCE(s.amount, 0)) AS amount,
                    COUNT(*) AS points,
                    MIN(s.respawn_min) AS minDelay,
                    MAX(COALESCE(s.respawn_max, s.respawn_min)) AS maxDelay,
                    MAX(COALESCE(s.boss_flag, 0)) AS boss
             FROM \`${T.SPAWNS}\` s
             LEFT JOIN \`${T.MAPS}\` mp ON mp.map_id = s.map_id
             WHERE s.map_id IS NOT NULL
               AND s.spawn_type IN (${FARM_SPAWN_TYPES.map(() => '?').join(', ')})
               AND COALESCE(mp.is_instance, 0) = 0
             GROUP BY s.mob_id, s.map_id
             ORDER BY s.mob_id ASC, s.map_id ASC`,
            FARM_SPAWN_TYPES
        );

        for (const row of rows) {
            const mobId = Number(row.mob_id);
            const acqMap = acqMapById.get(row.map);
            const hops = acqMap?.access_hops != null ? Number(acqMap.access_hops) : null;
            const reachable = acqMap ? Boolean(acqMap.access_reachable) : false;
            const questGated = acqMap ? Boolean(acqMap.quest_gated) : false;
            const spawn = {
                map: row.map,
                mapName: mapNameFor(row.map),
                amount: num(row.amount),
                points: num(row.points),
                boss: Boolean(row.boss),
                instance: false,
                respawnMs: row.minDelay != null ? num(row.minDelay) : null,
                respawnMaxMs: row.maxDelay != null ? num(row.maxDelay) : null,
                accessHops: hops,
                accessFriction: acqMap?.access_friction_effective != null
                    ? Number(acqMap.access_friction_effective)
                    : null,
                accessReachable: reachable,
                accessChannel: acqMap?.access_channel || null,
                questGated,
                accessDepth: hops,
                accessLabel: accessLabel(hops, reachable, questGated),
                farmDifficultyTier: acqMap?.farm_difficulty_tier || null,
                farmDifficultyPercentile: acqMap?.farm_difficulty_percentile != null
                    ? Number(acqMap.farm_difficulty_percentile)
                    : null
            };
            spawnRows.push({ ...row, ...spawn });
            if (!spawnsByMob.has(mobId)) spawnsByMob.set(mobId, []);
            spawnsByMob.get(mobId).push(spawn);
        }
    }

    for (const row of mobRows) {
        const mobId = Number(row.mob_id);
        const acq = acqMobById.get(mobId);
        if (!acq || !acq.has_permanent_spawn) continue;

        const drops = [];
        for (const dropRow of dropsByMob.get(mobId) || []) {
            const built = buildDrop(dropRow, itemById.get(Number(dropRow.item_id)));
            if (built) drops.push(built);
        }
        if (!drops.length) continue;

        drops.sort((a, b) => b.expectedBase - a.expectedBase || a.name.localeCompare(b.name, 'es'));

        let zenyNormal = 0;
        let zenyMvp = 0;
        for (const drop of drops) {
            if (drop.type === 'mvp') zenyMvp += drop.expectedBase;
            else zenyNormal += drop.expectedBase;
        }
        const zenyPerKillBase = zenyNormal + zenyMvp;
        const killsPerHour = acq.kills_per_hour != null ? Number(acq.kills_per_hour) : null;
        const zenyPerHourBase = killsPerHour != null ? zenyPerKillBase * killsPerHour : null;
        const hp = row.hp_effective != null ? Number(row.hp_effective) : num(acq.hp_effective);
        const modes = (() => {
            try {
                return typeof row.modes_effective === 'string'
                    ? JSON.parse(row.modes_effective)
                    : row.modes_effective;
            } catch {
                return null;
            }
        })();
        const fixedDrop = Boolean(modes?.FixedItemDrop);

        const spawnMaps = (spawnsByMob.get(mobId) || [])
            .slice()
            .sort((a, b) => b.amount - a.amount || a.map.localeCompare(b.map));
        const bestAccess = bestAccessFromSpawns(spawnMaps);

        const mob = {
            id: mobId,
            name: row.name || row.aegis_name,
            nameAegis: row.aegis_name,
            level: num(row.level ?? acq.level),
            hp,
            hpStatus: row.hp_status || acq.hp_status || null,
            baseExp: num(row.base_exp_effective),
            jobExp: num(row.job_exp_effective),
            mvpExp: num(row.mvp_exp_effective),
            class: row.mob_class || null,
            isMvp: Boolean(row.is_mvp) || Boolean(acq.is_boss && num(row.mvp_exp_effective) > 0),
            isBoss: Boolean(acq.is_boss) || String(row.mob_class || '').toLowerCase() === 'boss',
            fixedDrop,
            combatThreat: acq.combat_threat != null ? Number(acq.combat_threat) : null,
            specialtyTier: acq.specialty_tier || null,
            specialtyIndex: acq.specialty_index != null ? Number(acq.specialty_index) : null,
            farmerPoolShare: acq.farmer_pool_share != null ? Number(acq.farmer_pool_share) : null,
            killsPerHour,
            killsPerHourByTier: (() => {
                try {
                    return typeof acq.kills_per_hour_by_tier === 'string'
                        ? JSON.parse(acq.kills_per_hour_by_tier)
                        : acq.kills_per_hour_by_tier;
                } catch {
                    return null;
                }
            })(),
            oneshotDmgProxy: acq.oneshot_dmg_proxy != null ? Number(acq.oneshot_dmg_proxy) : null,
            zenyPerKillBase,
            zenyPerKillNormal: zenyNormal,
            zenyPerKillMvp: zenyMvp,
            zenyPerHourBase,
            dropCount: drops.length,
            drops,
            spawnMaps,
            spawnMapCount: spawnMaps.length,
            spawnAmount: spawnMaps.reduce((sum, s) => sum + s.amount, 0),
            hasWorldSpawn: spawnMaps.length > 0,
            accessDepth: bestAccess?.accessHops ?? null,
            accessHops: bestAccess?.accessHops ?? null,
            accessFriction: bestAccess?.accessFriction ?? null,
            accessLabel: bestAccess?.accessLabel ?? 'Sin ruta',
            accessReachable: bestAccess?.accessReachable ?? false,
            accessChannel: bestAccess?.accessChannel ?? null
        };

        mobs.push(mob);
        mobById.set(mobId, mob);
    }

    // Build maps from acq_maps + spawn composition
    const byMap = new Map();
    for (const row of spawnRows) {
        const mob = mobById.get(Number(row.mob_id));
        if (!mob) continue;
        let entry = byMap.get(row.map);
        if (!entry) {
            const acq = acqMapById.get(row.map);
            const hops = acq?.access_hops != null ? Number(acq.access_hops) : null;
            const reachable = acq ? Boolean(acq.access_reachable) : false;
            const questGated = acq ? Boolean(acq.quest_gated) : false;
            entry = {
                map: row.map,
                mapName: mapNameFor(row.map),
                accessDepth: hops,
                accessHops: hops,
                accessFriction: acq?.access_friction_effective != null
                    ? Number(acq.access_friction_effective)
                    : null,
                accessReachable: reachable,
                accessChannel: acq?.access_channel || null,
                questGated,
                accessLabel: accessLabel(hops, reachable, questGated),
                farmDifficultyTier: acq?.farm_difficulty_tier || null,
                farmDifficultyPercentile: acq?.farm_difficulty_percentile != null
                    ? Number(acq.farm_difficulty_percentile)
                    : null,
                specialtyTier: acq?.specialty_tier || null,
                specialtyIndex: acq?.specialty_index != null ? Number(acq.specialty_index) : null,
                combatThreatMax: acq?.combat_threat_max != null ? Number(acq.combat_threat_max) : null,
                oneshotDmgProxy: acq?.oneshot_dmg_proxy != null ? Number(acq.oneshot_dmg_proxy) : null,
                clearKillsPerHour: acq?.clear_kills_per_hour != null
                    ? Number(acq.clear_kills_per_hour)
                    : null,
                spawnEncountersPerHour: acq?.spawn_encounters_per_hour != null
                    ? Number(acq.spawn_encounters_per_hour)
                    : null,
                spawnDensity: acq?.spawn_density != null ? Number(acq.spawn_density) : null,
                farmerPoolShare: acq?.farmer_pool_share != null ? Number(acq.farmer_pool_share) : null,
                totalAmount: 0,
                minRespawnMs: null,
                maxRespawnMs: null,
                mobs: []
            };
            byMap.set(row.map, entry);
        }

        const amount = num(row.amount);
        entry.totalAmount += amount;
        entry.mobs.push({
            id: mob.id,
            name: mob.name,
            nameAegis: mob.nameAegis,
            level: mob.level,
            hp: mob.hp,
            amount,
            points: num(row.points),
            isMvp: mob.isMvp,
            isBoss: mob.isBoss,
            combatThreat: mob.combatThreat,
            specialtyTier: mob.specialtyTier,
            zenyPerKill: mob.zenyPerKillBase,
            zenyPerHour: mob.zenyPerHourBase,
            killsPerHour: mob.killsPerHour,
            // aliases
            mzw: mob.zenyPerKillBase,
            mzwBase: mob.zenyPerKillBase,
            zenyPerHp: mob.hp > 0 ? mob.zenyPerKillBase / mob.hp : 0,
            zenyPerHpBase: mob.hp > 0 ? mob.zenyPerKillBase / mob.hp : 0
        });

        const minDelay = num(row.minDelay, NaN);
        const maxDelay = num(row.maxDelay, NaN);
        if (Number.isFinite(minDelay) && minDelay > 0) {
            entry.minRespawnMs = entry.minRespawnMs == null
                ? minDelay
                : Math.min(entry.minRespawnMs, minDelay);
        }
        if (Number.isFinite(maxDelay) && maxDelay > 0) {
            entry.maxRespawnMs = entry.maxRespawnMs == null
                ? maxDelay
                : Math.max(entry.maxRespawnMs, maxDelay);
        }
    }

    maps = [...byMap.values()].map((entry) => {
        const mobsInMap = entry.mobs
            .slice()
            .sort((a, b) => b.amount - a.amount || a.name.localeCompare(b.name, 'es'));

        const pack = mobsInMap.filter((m) => m.amount >= FARM_PACK_MIN_AMOUNT);
        const packMobs = pack.length ? pack : mobsInMap;
        const packAmount = packMobs.reduce((sum, m) => sum + m.amount, 0);
        const weightedZenyPerKill = packAmount > 0
            ? packMobs.reduce((sum, m) => sum + m.zenyPerKill * m.amount, 0) / packAmount
            : 0;
        const zenyPerHour = entry.clearKillsPerHour != null
            ? weightedZenyPerKill * entry.clearKillsPerHour
            : null;

        return {
            ...entry,
            mobs: mobsInMap,
            mobCount: mobsInMap.length,
            farmPackMobCount: pack.length || mobsInMap.length,
            minMobLevel: mobsInMap.length ? Math.min(...mobsInMap.map((m) => m.level)) : 0,
            maxMobLevel: mobsInMap.length ? Math.max(...mobsInMap.map((m) => m.level)) : 0,
            weightedZenyPerKill,
            zenyPerHour,
            // aliases used by WorldMap / old UI
            weightedMzw: zenyPerHour ?? weightedZenyPerKill,
            weightedZenyPerHp: 0,
            maxMzw: mobsInMap.length ? Math.max(...mobsInMap.map((m) => m.zenyPerKill)) : 0
        };
    });

    ready = true;
    console.log(
        `Índice de farmeo (NPC): ${mobs.length} mobs, ${maps.length} mapas (acq_*)`
    );
    return true;
}

function includesMobTerm(mob, term) {
    if (!term) return true;
    if (`${mob.name} ${mob.nameAegis}`.toLowerCase().includes(term)) return true;
    return mob.drops.some((drop) => `${drop.name} ${drop.nameAegis || ''}`.toLowerCase().includes(term));
}

function includesMapTerm(map, term) {
    if (!term) return true;
    if (`${map.map} ${map.mapName}`.toLowerCase().includes(term)) return true;
    return map.mobs.some((mob) => `${mob.name} ${mob.nameAegis}`.toLowerCase().includes(term));
}

function sortMobs(list, sort, order) {
    const direction = order === 'asc' ? 1 : -1;
    return list.slice().sort((a, b) => {
        let cmp = 0;
        switch (sort) {
            case 'name':
                cmp = a.name.localeCompare(b.name, 'es');
                break;
            case 'level':
                cmp = a.level - b.level;
                break;
            case 'hp':
                cmp = a.hp - b.hp;
                break;
            case 'combatThreat':
                cmp = (a.combatThreat ?? -1) - (b.combatThreat ?? -1);
                break;
            case 'killsPerHour':
                cmp = (a.killsPerHour ?? -1) - (b.killsPerHour ?? -1);
                break;
            case 'zenyPerKill':
            case 'mzw':
                cmp = a.zenyPerKill - b.zenyPerKill;
                break;
            case 'access':
                cmp = (a.accessHops ?? 999) - (b.accessHops ?? 999);
                break;
            case 'spawnAmount':
                cmp = a.spawnAmount - b.spawnAmount;
                break;
            case 'dropCount':
                cmp = a.dropCount - b.dropCount;
                break;
            case 'zenyPerHour':
            default:
                cmp = (a.zenyPerHour ?? -1) - (b.zenyPerHour ?? -1);
                break;
        }
        if (cmp === 0) cmp = a.name.localeCompare(b.name, 'es');
        return cmp * direction;
    });
}

function sortMaps(list, sort, order) {
    const direction = order === 'asc' ? 1 : -1;
    return list.slice().sort((a, b) => {
        let cmp = 0;
        switch (sort) {
            case 'name':
                cmp = a.mapName.localeCompare(b.mapName, 'es');
                break;
            case 'level':
                cmp = a.maxMobLevel - b.maxMobLevel;
                break;
            case 'access':
                cmp = (a.accessHops ?? 999) - (b.accessHops ?? 999);
                break;
            case 'difficulty':
                cmp = (a.farmDifficultyPercentile ?? -1) - (b.farmDifficultyPercentile ?? -1);
                break;
            case 'combatThreat':
                cmp = (a.combatThreatMax ?? -1) - (b.combatThreatMax ?? -1);
                break;
            case 'totalAmount':
                cmp = a.totalAmount - b.totalAmount;
                break;
            case 'zenyPerKill':
            case 'mzw':
                cmp = a.weightedZenyPerKill - b.weightedZenyPerKill;
                break;
            case 'zenyPerHour':
            default:
                cmp = (a.zenyPerHour ?? -1) - (b.zenyPerHour ?? -1);
                break;
        }
        if (cmp === 0) cmp = a.map.localeCompare(b.map);
        return cmp * direction;
    });
}

export function getFarmingMobs(queryParams = {}) {
    const { page, limit, offset } = parsePagination(queryParams);
    const term = String(queryParams.q || '').trim().toLowerCase();
    const levelMin = parseIntParam(queryParams.levelMin);
    const levelMax = parseIntParam(queryParams.levelMax);
    const hpMin = parseIntParam(queryParams.hpMin);
    const hpMax = parseIntParam(queryParams.hpMax);
    const minZenyPerKill = queryParams.minZenyPerKill != null
        ? Number(queryParams.minZenyPerKill)
        : (queryParams.minMzw != null ? Number(queryParams.minMzw) : null);
    const minZenyPerHour = queryParams.minZenyPerHour != null
        ? Number(queryParams.minZenyPerHour)
        : null;
    const accessMax = parseIntParam(queryParams.accessMax);
    const threatMin = queryParams.threatMin != null ? Number(queryParams.threatMin) : null;
    const threatMax = queryParams.threatMax != null ? Number(queryParams.threatMax) : null;
    const specialty = String(queryParams.specialty || '').trim() || null;
    const hideBoss = parseBool(queryParams.hideBoss) === true;
    const hideMvp = parseBool(queryParams.mvp) === false;
    const playerLevel = parseIntParam(queryParams.level);
    const applyPenalty = parseBool(queryParams.penalty) === true;
    const sort = String(queryParams.sort || 'zenyPerHour');
    const order = String(queryParams.order || 'desc');

    let list = mobs.filter((mob) => {
        if (!mob.hasWorldSpawn) return false;
        if (term && !includesMobTerm(mob, term)) return false;
        if (levelMin != null && mob.level < levelMin) return false;
        if (levelMax != null && mob.level > levelMax) return false;
        if (hpMin != null && mob.hp < hpMin) return false;
        if (hpMax != null && mob.hp > hpMax) return false;
        if (hideBoss && mob.isBoss) return false;
        if (hideMvp && mob.isMvp) return false;
        if (specialty && mob.specialtyTier !== specialty) return false;
        if (threatMin != null && (mob.combatThreat == null || mob.combatThreat < threatMin)) return false;
        if (threatMax != null && (mob.combatThreat == null || mob.combatThreat > threatMax)) return false;
        if (accessMax != null && (mob.accessHops == null || mob.accessHops > accessMax)) return false;
        return true;
    }).map((mob) => decorateMob(mob, playerLevel, applyPenalty));

    if (minZenyPerKill != null && Number.isFinite(minZenyPerKill)) {
        list = list.filter((mob) => mob.zenyPerKill >= minZenyPerKill);
    }
    if (minZenyPerHour != null && Number.isFinite(minZenyPerHour)) {
        list = list.filter((mob) => (mob.zenyPerHour ?? 0) >= minZenyPerHour);
    }

    list = sortMobs(list, sort, order);
    const total = list.length;
    const results = list.slice(offset, offset + limit).map((mob) => ({
        ...mob,
        drops: mob.drops.slice(0, 12)
    }));

    return {
        total,
        page,
        limit,
        valueSource: 'npc',
        playerLevel: applyPenalty ? playerLevel : null,
        penaltyApplied: Boolean(applyPenalty && playerLevel != null),
        results
    };
}

export function getFarmingMobById(id, queryParams = {}) {
    const mob = mobById.get(Number(id));
    if (!mob) return null;
    const playerLevel = parseIntParam(queryParams.level);
    const applyPenalty = parseBool(queryParams.penalty) === true;
    return decorateMob(mob, playerLevel, applyPenalty);
}

export function getFarmingMaps(queryParams = {}) {
    const { page, limit, offset } = parsePagination(queryParams);
    const term = String(queryParams.q || '').trim().toLowerCase();
    const levelMin = parseIntParam(queryParams.levelMin);
    const levelMax = parseIntParam(queryParams.levelMax);
    const accessMax = parseIntParam(queryParams.accessMax);
    const frictionMax = queryParams.frictionMax != null ? Number(queryParams.frictionMax) : null;
    const minZenyPerHour = queryParams.minZenyPerHour != null
        ? Number(queryParams.minZenyPerHour)
        : (queryParams.minMzw != null ? Number(queryParams.minMzw) : null);
    const difficulty = String(queryParams.difficulty || '').trim() || null;
    const specialty = String(queryParams.specialty || '').trim() || null;
    const oneshotMax = parseIntParam(queryParams.oneshotMax);
    const reachableOnly = parseBool(queryParams.reachableOnly) !== false;
    const sort = String(queryParams.sort || 'zenyPerHour');
    const order = String(queryParams.order || 'desc');

    let list = maps.filter((map) => {
        if (term && !includesMapTerm(map, term)) return false;
        if (reachableOnly && !map.accessReachable) return false;
        if (levelMin != null && map.maxMobLevel < levelMin) return false;
        if (levelMax != null && map.minMobLevel > levelMax) return false;
        if (accessMax != null && (map.accessHops == null || map.accessHops > accessMax)) return false;
        if (frictionMax != null && (map.accessFriction == null || map.accessFriction > frictionMax)) {
            return false;
        }
        if (difficulty && map.farmDifficultyTier !== difficulty) return false;
        if (specialty && map.specialtyTier !== specialty) return false;
        if (oneshotMax != null && (map.oneshotDmgProxy == null || map.oneshotDmgProxy > oneshotMax)) {
            return false;
        }
        if (minZenyPerHour != null && Number.isFinite(minZenyPerHour)) {
            if ((map.zenyPerHour ?? 0) < minZenyPerHour) return false;
        }
        return true;
    });

    list = sortMaps(list, sort, order);
    const total = list.length;
    const results = list.slice(offset, offset + limit);

    return {
        total,
        page,
        limit,
        valueSource: 'npc',
        playerLevel: null,
        penaltyApplied: false,
        results
    };
}

export function getFarmingMapByName(mapId, queryParams = {}) {
    const found = maps.find((map) => map.map === mapId);
    if (!found) return null;
    // Maps don't apply per-player drop penalty in aggregate; return as-is.
    void queryParams;
    return found;
}
