import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { query } from '../../services/mariadb.js';
import { T } from './gameDb.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS_DIR = path.resolve(__dirname, '../../../assets');
const GARRETT_PATH = path.join(ASSETS_DIR, 'items/garrett.json');

/**
 * Closed estimate from ozro-data (must match analyzers/acquisition_difficulty.py):
 *   P = replacement_zeny × scarcity_factor ^ PRICE_SCARCITY_ALPHA
 * No utility term; no external market. Recomputed on the fly from R and S.
 */
export const PRICE_SCARCITY_ALPHA = 1.0;

let marketById = new Map();
/** @type {Map<number, { replacementZeny: number|null, scarcityFactor: number|null }>} */
let acqById = new Map();

function numberOrNull(value) {
    if (value === null || value === undefined) return null;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
}

/**
 * @param {number|null|undefined} replacementZeny R
 * @param {number|null|undefined} scarcityFactor S
 * @param {number} [alpha]
 * @returns {number|null}
 */
export function estimateMarketZeny(replacementZeny, scarcityFactor, alpha = PRICE_SCARCITY_ALPHA) {
    const r = numberOrNull(replacementZeny);
    const s = numberOrNull(scarcityFactor);
    if (r === null || s === null || r < 0 || s <= 0) return null;
    return Math.round(r * s ** alpha);
}

function loadGarrettPrices() {
    const prices = new Map();
    try {
        const data = JSON.parse(fs.readFileSync(GARRETT_PATH, 'utf8'));
        for (const offer of data.offers || []) {
            const itemId = Number(offer.itemId);
            const value = numberOrNull(offer.price);
            if (Number.isFinite(itemId) && value !== null && value > 0) {
                prices.set(itemId, Math.max(prices.get(itemId) || 0, value));
            }
        }
        for (const mission of data.missions || []) {
            const itemId = Number(mission.itemId);
            const value = numberOrNull(mission.unitPrice);
            if (Number.isFinite(itemId) && value !== null && value > 0) {
                prices.set(itemId, Math.max(prices.get(itemId) || 0, value));
            }
        }
    } catch (error) {
        console.warn(`No se pudo leer ${GARRETT_PATH}: ${error.message}`);
    }
    return prices;
}

const garrettById = loadGarrettPrices();

/**
 * Carga anclas legacy (ozro_market_item) si existen, y R/S desde ozro_acq_items.
 */
export async function initializeItemValues() {
    try {
        const rows = await query(
            'SELECT item_id, npc_buy, mid, npc_sell FROM `ozro_market_item`'
        );
        marketById = new Map(
            rows.map((row) => [
                Number(row.item_id),
                {
                    npcBuy: numberOrNull(row.npc_buy),
                    mid: numberOrNull(row.mid),
                    npcSell: numberOrNull(row.npc_sell)
                }
            ])
        );
        console.log(`Valores de mercado cargados: ${marketById.size} items`);
    } catch (error) {
        marketById = new Map();
        console.warn(`No se pudo cargar ozro_market_item: ${error.message}`);
    }

    try {
        const rows = await query(
            `SELECT item_id, replacement_zeny, effort_zeny_index, scarcity_factor
             FROM \`${T.ACQ_ITEMS}\``
        );
        acqById = new Map(
            rows.map((row) => {
                const replacement =
                    numberOrNull(row.replacement_zeny) ?? numberOrNull(row.effort_zeny_index);
                return [
                    Number(row.item_id),
                    {
                        replacementZeny: replacement,
                        scarcityFactor: numberOrNull(row.scarcity_factor)
                    }
                ];
            })
        );
        console.log(`Acq R/S cargados: ${acqById.size} items (α=${PRICE_SCARCITY_ALPHA})`);
    } catch (error) {
        acqById = new Map();
        console.warn(`No se pudo cargar ${T.ACQ_ITEMS}: ${error.message}`);
    }
}

export function getAcqPricing(itemId) {
    return acqById.get(Number(itemId)) ?? null;
}

export function npcValue(item) {
    if (!item || Number(item.trade_nosell) === 1) return 0;

    // Prefer Master World effective sell (already resolved in ozro_items).
    const effectiveSell = numberOrNull(item.sell_effective ?? item.price_sell);
    if (effectiveSell !== null && effectiveSell > 0) return effectiveSell;

    let buy = numberOrNull(item.buy_effective ?? item.price_buy);
    let sell = numberOrNull(item.sell_base ?? item.price_sell);

    if (buy === null && sell !== null) buy = sell * 2;
    if (sell === null && buy !== null) sell = Math.floor(buy / 2);

    if (buy === null) buy = 0;
    if (sell === null) sell = 0;

    if (buy / 124 < sell / 75) sell = 1;
    return sell > 0 ? sell : 0;
}

export function garrettValue(item) {
    if (!item) return null;
    return garrettById.get(Number(item.id)) ?? null;
}

export function marketValue(item) {
    if (!item) return null;
    const entry = marketById.get(Number(item.id));
    return entry?.npcBuy && entry.npcBuy > 0 ? entry.npcBuy : null;
}

export function marketMidValue(item) {
    if (!item) return null;
    const entry = marketById.get(Number(item.id));
    return entry?.mid && entry.mid > 0 ? entry.mid : null;
}

/**
 * Estimado de mercado OzRo: P = R × S^α from acq_items (on the fly).
 * Soft reference for pawn/UI — not a listing price and not player-market data.
 */
export function tasadorValue(item) {
    if (!item) return null;
    const acq = acqById.get(Number(item.id ?? item.item_id));
    if (!acq) return null;
    return estimateMarketZeny(acq.replacementZeny, acq.scarcityFactor);
}

/**
 * Prioridad de venta:
 *   1. Garrett si el item está en su mesa (oferta o misión).
 *   2. Precio de compra NPC del master de mercado.
 *   3. Precio NPC de item_db como fallback.
 */
export function bestItemValue(item) {
    const garrett = garrettValue(item);
    if (garrett !== null && garrett > 0) {
        return { value: garrett, source: 'garrett' };
    }

    const market = marketValue(item);
    if (market !== null && market > 0) {
        return { value: market, source: 'market' };
    }

    const npc = npcValue(item);
    if (npc > 0) {
        return { value: npc, source: 'npc' };
    }

    return { value: 0, source: null };
}
