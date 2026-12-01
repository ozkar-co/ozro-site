import { Router } from 'express';
import {
    getEnchantById,
    getEnchantMeta,
    searchEnchants
} from '../services/npcEnchantQuery.js';
import { isWorldDataAvailable, worldUnavailableError } from '../services/gameDb.js';
import { responseCache } from '../services/responseCache.js';

const router = Router();

router.use((req, res, next) => {
    if (!isWorldDataAvailable()) {
        return res.status(503).json(worldUnavailableError());
    }
    next();
});

router.use(responseCache('enchants', 30 * 60 * 1000));

router.get('/meta', async (req, res) => {
    try {
        res.json(await getEnchantMeta());
    } catch (error) {
        console.error('Error al obtener meta de enchants:', error);
        res.status(500).json({ error: 'Error al obtener meta de enchants' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const id = String(req.params.id || '').trim();
        if (!id || id.length < 8) {
            return res.status(400).json({ error: 'ID de enchant inválido' });
        }
        const enchant = await getEnchantById(id);
        if (!enchant) {
            return res.status(404).json({ error: 'Fuente de enchant no encontrada' });
        }
        res.json(enchant);
    } catch (error) {
        console.error('Error al obtener enchant:', error);
        res.status(500).json({ error: 'Error al obtener enchant' });
    }
});

router.get('/', async (req, res) => {
    try {
        res.json(await searchEnchants(req.query));
    } catch (error) {
        console.error('Error al buscar enchants:', error);
        res.status(error.status || 500).json({
            error: error.message || 'Error al buscar enchants'
        });
    }
});

export default router;
