import { Router } from 'express';
import {
    getMarketItemRaw,
    pickRandomTasableItem,
    simulateMarket
} from '../services/marketSimulator.js';

const router = Router();

router.get('/item/:id', async (req, res) => {
    try {
        const itemId = Number.parseInt(req.params.id, 10);
        res.json(await getMarketItemRaw(itemId));
    } catch (error) {
        const status = error.status || 500;
        if (status >= 500) console.error('Error al leer item del mercado:', error);
        res.status(status).json({ error: error.message || 'Error al leer item del mercado' });
    }
});

router.get('/random', async (req, res) => {
    try {
        res.json(await pickRandomTasableItem());
    } catch (error) {
        const status = error.status || 500;
        if (status >= 500) console.error('Error al elegir item aleatorio:', error);
        res.status(status).json({
            error: error.message || 'Error al elegir item aleatorio',
            hint: status === 500 ? 'Verifica que ozro_acq_items esté sincronizada' : undefined
        });
    }
});

router.get('/simulate', async (req, res) => {
    try {
        const itemId = Number.parseInt(req.query.itemId, 10);
        const result = await simulateMarket({ itemId });
        res.json(result);
    } catch (error) {
        const status = error.status || 500;
        if (status >= 500) {
            console.error('Error al simular mercado:', error);
        }
        res.status(status).json({
            error: error.message || 'Error al simular mercado',
            hint: status === 500 ? 'Verifica que ozro_acq_items esté sincronizada' : undefined
        });
    }
});

export default router;
