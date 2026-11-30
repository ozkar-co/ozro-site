import { Router } from 'express';
import { getComboById, getComboMeta, searchCombos } from '../services/comboQuery.js';
import { isWorldDataAvailable, worldUnavailableError } from '../services/gameDb.js';
import { responseCache } from '../services/responseCache.js';

const router = Router();

router.use((req, res, next) => {
    if (!isWorldDataAvailable()) {
        return res.status(503).json(worldUnavailableError());
    }
    next();
});

router.use(responseCache('combos', 30 * 60 * 1000));

router.get('/meta', async (req, res) => {
    try {
        res.json(await getComboMeta());
    } catch (error) {
        console.error('Error al obtener meta de combos:', error);
        res.status(500).json({ error: 'Error al obtener meta de combos' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const id = String(req.params.id || '').trim();
        if (!id || id.length < 8) {
            return res.status(400).json({ error: 'ID de combo inválido' });
        }
        const combo = await getComboById(id);
        if (!combo) {
            return res.status(404).json({ error: 'Combo no encontrado' });
        }
        res.json(combo);
    } catch (error) {
        console.error('Error al obtener combo:', error);
        res.status(500).json({ error: 'Error al obtener combo' });
    }
});

router.get('/', async (req, res) => {
    try {
        res.json(await searchCombos(req.query));
    } catch (error) {
        console.error('Error al buscar combos:', error);
        res.status(error.status || 500).json({
            error: error.message || 'Error al buscar combos'
        });
    }
});

export default router;
