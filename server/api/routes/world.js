import { Router } from 'express';
import { isMobDataAvailable, mobUnavailableError } from '../services/gameDb.js';
import { responseCache } from '../services/responseCache.js';
import {
    getWorldAccess,
    getWorldAccessPath,
    getWorldview
} from '../services/worldviewQuery.js';

const router = Router();

router.use((req, res, next) => {
    if (!isMobDataAvailable()) {
        return res.status(503).json(mobUnavailableError());
    }
    next();
});

router.use(responseCache('world', 30 * 60 * 1000));

router.get('/worldview', async (req, res) => {
    try {
        res.json(await getWorldview());
    } catch (error) {
        console.error('Error al obtener worldview:', error);
        res.status(500).json({
            error: 'Error al obtener el mapa del mundo',
            detail: error.message
        });
    }
});

router.get('/access', async (req, res) => {
    try {
        res.json(await getWorldAccess());
    } catch (error) {
        console.error('Error al obtener acceso mundial:', error);
        res.status(500).json({
            error: 'Error al obtener accesibilidad de mapas',
            detail: error.message
        });
    }
});

router.get('/access/:mapId', async (req, res) => {
    try {
        const detail = await getWorldAccessPath(req.params.mapId);
        if (!detail) {
            return res.status(404).json({ error: 'Mapa no encontrado' });
        }
        res.json(detail);
    } catch (error) {
        console.error('Error al obtener ruta de acceso:', error);
        res.status(500).json({
            error: 'Error al obtener ruta de acceso',
            detail: error.message
        });
    }
});

export default router;
