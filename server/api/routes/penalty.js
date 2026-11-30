import { Router } from 'express';
import { responseCache } from '../services/responseCache.js';
import { getLevelPenaltyData } from '../services/levelPenalty.js';

const router = Router();

router.use(responseCache('penalty', 30 * 60 * 1000));

router.get('/', async (req, res) => {
    try {
        const data = await getLevelPenaltyData();
        if (!data) {
            return res.status(503).json({
                error: 'Datos de penalización no disponibles',
                hint: `Revisa la tabla ozro_dataset_level_penalty`
            });
        }
        res.json(data);
    } catch (error) {
        console.error('Error al obtener penalización por nivel:', error);
        res.status(500).json({ error: 'Error al obtener penalización por nivel' });
    }
});

export default router;
