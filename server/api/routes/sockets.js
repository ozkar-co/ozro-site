import { Router } from 'express';
import { getEnchantMeta, searchSockets } from '../services/npcEnchantQuery.js';
import { isWorldDataAvailable, worldUnavailableError } from '../services/gameDb.js';
import { responseCache } from '../services/responseCache.js';

const router = Router();

router.use((req, res, next) => {
    if (!isWorldDataAvailable()) {
        return res.status(503).json(worldUnavailableError());
    }
    next();
});

router.use(responseCache('sockets', 30 * 60 * 1000));

router.get('/meta', async (req, res) => {
    try {
        const meta = await getEnchantMeta();
        res.json({
            sources: meta.socketSources,
            transforms: meta.socketTransforms
        });
    } catch (error) {
        console.error('Error al obtener meta de sockets:', error);
        res.status(500).json({ error: 'Error al obtener meta de sockets' });
    }
});

router.get('/', async (req, res) => {
    try {
        res.json(await searchSockets(req.query));
    } catch (error) {
        console.error('Error al buscar sockets:', error);
        res.status(error.status || 500).json({
            error: error.message || 'Error al buscar sockets'
        });
    }
});

export default router;
