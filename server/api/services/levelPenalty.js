/**
 * Level penalty curves from ozro_dataset_level_penalty.
 * DB stores YAML anchors only; gaps are filled like PenaltyDatabase::loadingFinished
 * (propagate last defined rate from Difference 0 outward; unset default = 100).
 */
import { query } from '../../services/mariadb.js';
import { T } from './gameDb.js';

/** Matches rAthena map.hpp MAX_LEVEL for this server. */
export const DEFAULT_MAX_LEVEL = 275;

const FILL_RULE =
    'Propagate last defined rate from Difference 0 outward (PenaltyDatabase::loadingFinished). Default unset = 100.';

let cached = null;

/**
 * @param {Array<{difference: number, rate: number}>} anchors
 * @param {number} maxLevel
 */
export function fillPenaltyRates(anchors, maxLevel = DEFAULT_MAX_LEVEL) {
    const minDiff = -maxLevel;
    const maxDiff = maxLevel;
    const size = maxDiff - minDiff + 1;
    const rates = new Array(size).fill(null);

    for (const row of anchors || []) {
        const difference = Number(row.difference);
        const rate = Number(row.rate);
        if (!Number.isFinite(difference) || !Number.isFinite(rate)) continue;
        if (difference < minDiff || difference > maxDiff) continue;
        rates[difference - minDiff] = rate;
    }

    let lastRate = 100;
    for (let difference = 0; difference <= maxDiff; difference += 1) {
        const index = difference - minDiff;
        if (rates[index] == null) rates[index] = lastRate;
        else lastRate = rates[index];
    }

    lastRate = 100;
    for (let difference = 0; difference >= minDiff; difference -= 1) {
        const index = difference - minDiff;
        if (rates[index] == null) rates[index] = lastRate;
        else lastRate = rates[index];
    }

    return { rates, minDiff, maxDiff };
}

function normalizeTypeKey(type) {
    return String(type || '')
        .trim()
        .toLowerCase()
        .replace(/-/g, '_');
}

function typeBucket(type) {
    const key = normalizeTypeKey(type);
    if (key === 'exp') return 'exp';
    if (key === 'drop') return 'drop';
    if (key === 'mvp_exp') return 'mvp_exp';
    if (key === 'mvp_drop') return 'mvp_drop';
    return null;
}

/**
 * @param {number} [maxLevel]
 */
export async function loadLevelPenaltyFromDb(maxLevel = DEFAULT_MAX_LEVEL) {
    try {
        const rows = await query(
            `SELECT type, difference, rate FROM \`${T.LEVEL_PENALTY}\` ORDER BY type, difference`
        );
        const byType = new Map();
        for (const row of rows) {
            const bucket = typeBucket(row.type);
            if (!bucket) continue;
            if (!byType.has(bucket)) byType.set(bucket, []);
            byType.get(bucket).push({
                difference: Number(row.difference),
                rate: Number(row.rate)
            });
        }

        const build = (key) => {
            const list = byType.get(key);
            if (!list?.length) return null;
            return fillPenaltyRates(list, maxLevel);
        };

        const exp = build('exp');
        const drop = build('drop');
        const mvpExp = build('mvp_exp');
        const mvpDrop = build('mvp_drop');

        if (!exp && !drop && !mvpExp && !mvpDrop) return null;

        const ranges = [exp, drop, mvpExp, mvpDrop].filter(Boolean);
        const minDiff = Math.min(...ranges.map((r) => r.minDiff));
        const maxDiff = Math.max(...ranges.map((r) => r.maxDiff));
        const empty = fillPenaltyRates([], maxLevel);

        return {
            schemaVersion: 1,
            source: [T.LEVEL_PENALTY],
            maxLevel,
            minDiff,
            maxDiff,
            fill_rule: FILL_RULE,
            penalties: {
                // Farming always indexes drop/exp; missing type → flat 100%
                exp: { rates: (exp || empty).rates },
                drop: { rates: (drop || empty).rates },
                ...(mvpExp ? { mvp_exp: { rates: mvpExp.rates } } : {}),
                ...(mvpDrop ? { mvp_drop: { rates: mvpDrop.rates } } : {})
            }
        };
    } catch (error) {
        console.warn(`No se pudo leer ${T.LEVEL_PENALTY}: ${error.message}`);
        return null;
    }
}

export async function getLevelPenaltyData({ force = false } = {}) {
    if (!force && cached) return cached;
    cached = await loadLevelPenaltyFromDb();
    return cached;
}

export function clearLevelPenaltyCache() {
    cached = null;
}

/**
 * @param {{ minDiff?: number, penalties?: Record<string, { rates: number[] }> } | null} data
 * @param {'drop'|'exp'|'mvp_exp'|'mvp_drop'} type
 * @param {number} levelDifference
 */
export function penaltyRate(data, type, levelDifference) {
    const rates = data?.penalties?.[type]?.rates;
    if (!Array.isArray(rates) || rates.length === 0) return 100;
    const minDiff = Number(data.minDiff) || 0;
    const index = Math.max(0, Math.min(rates.length - 1, levelDifference - minDiff));
    return Number(rates[index]) || 100;
}
