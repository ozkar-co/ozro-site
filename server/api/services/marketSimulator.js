/**
 * Simulador de mercado — tasación media (P) + tiempo de venta esperado (T)
 * desde ozro_acq_items. Reemplaza el experimento basado en ozro_market_item.
 */
import { query } from '../../services/mariadb.js';
import { T } from './gameDb.js';
import { getItemDisplayName } from './itemInfo.js';
import {
    PRICE_CAP,
    PRICE_HOURS_BOOST,
    PRICE_HOURS_HALFSAT,
    PRICE_SCALE,
    PRICE_SCARCITY_ALPHA,
    SELL_TIME_BASE,
    SELL_TIME_BETA,
    SELL_TIME_GAMMA,
    SELL_TIME_K,
    ensureItemValues,
    estimateMarketZeny,
    estimateSellTimeHours,
    getAcqPricing,
    pickRandomTasableItemId,
    sellTimeBucket
} from './itemValue.js';

const BUCKET_LABEL = {
    horas: 'Horas',
    dias: 'Días',
    semanas: 'Semanas',
    meses: 'Meses'
};

function formatSellTimeLabel(hours, bucket) {
    if (hours == null || !Number.isFinite(hours)) return null;
    if (bucket === 'horas' || hours < 24) {
        return `~${hours.toFixed(1)} h`;
    }
    if (bucket === 'dias' || hours < 24 * 7) {
        return `~${(hours / 24).toFixed(1)} días`;
    }
    if (bucket === 'semanas' || hours < 24 * 30) {
        return `~${(hours / (24 * 7)).toFixed(1)} semanas`;
    }
    return `~${(hours / (24 * 30)).toFixed(1)} meses`;
}

async function loadItemRow(itemId) {
    const rows = await query(
        `SELECT item_id, aegis_name, name, type, slots,
                refineable, buy_effective, sell_effective, buy_base, sell_base
         FROM \`${T.ITEMS}\`
         WHERE item_id = ?
         LIMIT 1`,
        [itemId]
    );
    return rows[0] || null;
}

function mapSearchResult(row, itemId) {
    return {
        id: itemId,
        name: getItemDisplayName(itemId) ?? row.name ?? row.aegis_name ?? `#${itemId}`,
        nameAegis: row.aegis_name || '',
        type: row.type || '',
        slots: Number(row.slots) || 0,
        refineable: Boolean(row.refineable),
        priceBuy: Number(row.buy_effective ?? row.buy_base) || 0,
        priceSell: Number(row.sell_effective ?? row.sell_base) || 0
    };
}

/**
 * @param {{ itemId: number }} params
 */
export async function simulateMarket({ itemId }) {
    const baseId = Number(itemId);
    if (!Number.isFinite(baseId) || baseId <= 0) {
        const error = new Error('itemId inválido');
        error.status = 400;
        throw error;
    }

    await ensureItemValues();

    const row = await loadItemRow(baseId);
    if (!row) {
        const error = new Error('Item no encontrado');
        error.status = 404;
        throw error;
    }

    const name =
        getItemDisplayName(baseId) ?? row.name ?? row.aegis_name ?? `#${baseId}`;
    const item = {
        itemId: baseId,
        name,
        nameAegis: row.aegis_name || null,
        type: row.type || null,
        slots: Number(row.slots) || 0
    };

    const acq = getAcqPricing(baseId);
    const hours = acq?.pricingHours ?? null;
    const scarcity = acq?.scarcityFactor ?? null;
    const price =
        acq?.marketEstimate ?? estimateMarketZeny(hours, scarcity);
    const sellHours =
        acq?.sellTimeHours ?? estimateSellTimeHours(hours, scarcity);
    const bucket =
        acq?.sellTimeBucket ?? sellTimeBucket(sellHours);

    const model = {
        price:
            'P = min(cap, scale × log1p(H) × S^α × (1 + boost×H/(H+halfsat)))',
        sellTime: 'T = base + k × H^β × S^γ',
        constants: {
            priceScale: PRICE_SCALE,
            priceScarcityAlpha: PRICE_SCARCITY_ALPHA,
            priceCap: PRICE_CAP,
            priceHoursBoost: PRICE_HOURS_BOOST,
            priceHoursHalfsat: PRICE_HOURS_HALFSAT,
            sellTimeBase: SELL_TIME_BASE,
            sellTimeK: SELL_TIME_K,
            sellTimeBeta: SELL_TIME_BETA,
            sellTimeGamma: SELL_TIME_GAMMA
        }
    };

    if (price == null || sellHours == null) {
        return {
            schemaVersion: 2,
            tasable: false,
            item,
            reason:
                'Este objeto no tiene una ruta de adquisición fiable para tasar (faltan horas de farmeo/box resueltas).',
            model,
            explain: {
                summary:
                    'La tasación usa el esfuerzo mínimo fiable para conseguir el ítem (H) y su escasez estructural (S). Sin ambos, el NPC comprador no ofrece precio.',
                price: null,
                sellTime: null
            }
        };
    }

    return {
        schemaVersion: 2,
        tasable: true,
        item,
        appraisal: {
            zeny: price
        },
        sellTime: {
            hours: sellHours,
            bucket,
            bucketLabel: BUCKET_LABEL[bucket] || bucket,
            label: formatSellTimeLabel(sellHours, bucket)
        },
        inputs: {
            pricingHours: hours,
            scarcityFactor: scarcity,
            pricingRouteKind: acq?.pricingRouteKind ?? null,
            specialtyTier: acq?.specialtyTier ?? null
        },
        model,
        explain: {
            summary:
                'Estimación de lo que pagaría un NPC comprador y del tiempo esperado hasta que el objeto “salga” de su stock. No es una oferta P2P ni un mercado de jugadores.',
            price:
                'El precio medio comprime el esfuerzo de obtención (H) y la escasez (S), con tope para que la compra no compita con el farmeo a NPC como motor de zeny.',
            sellTime:
                'El tiempo de venta parte de una base fija y crece con el mismo esfuerzo y escasez: lo más raro o difícil de reponer tarda más en colocarse.'
        }
    };
}

/**
 * Item aleatorio entre los ~10% con market_estimate (ruta de adquisición fiable).
 */
export async function pickRandomTasableItem() {
    await ensureItemValues();
    const itemId = pickRandomTasableItemId();
    if (itemId == null) {
        const error = new Error('No hay items tasables disponibles.');
        error.status = 404;
        throw error;
    }

    const row = await loadItemRow(itemId);
    if (!row) {
        const error = new Error('Item tasable no encontrado en item_db.');
        error.status = 404;
        throw error;
    }

    return mapSearchResult(row, itemId);
}

/** @deprecated raw master ya no se usa; se mantiene por compatibilidad de ruta */
export async function getMarketItemRaw(itemId) {
    const result = await simulateMarket({ itemId });
    return {
        item: result,
        tags: []
    };
}
