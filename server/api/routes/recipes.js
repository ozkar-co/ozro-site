import { Router } from 'express';
import { getRecipeById, getRecipeMeta, searchRecipes } from '../services/recipeQuery.js';
import { isWorldDataAvailable, worldUnavailableError } from '../services/gameDb.js';
import { responseCache } from '../services/responseCache.js';

const router = Router();

router.use((req, res, next) => {
    if (!isWorldDataAvailable()) {
        return res.status(503).json(worldUnavailableError());
    }
    next();
});

router.use(responseCache('recipes', 30 * 60 * 1000));

router.get('/meta', async (req, res) => {
    try {
        res.json(await getRecipeMeta());
    } catch (error) {
        console.error('Error al obtener meta de recetas:', error);
        res.status(500).json({ error: 'Error al obtener meta de recetas' });
    }
});

router.get('/:recipeId', async (req, res) => {
    try {
        const recipeId = String(req.params.recipeId || '').trim();
        if (!recipeId || recipeId.length < 8) {
            return res.status(400).json({ error: 'ID de receta inválido' });
        }
        const recipe = await getRecipeById(recipeId);
        if (!recipe) {
            return res.status(404).json({ error: 'Receta no encontrada' });
        }
        res.json(recipe);
    } catch (error) {
        console.error('Error al obtener receta:', error);
        res.status(500).json({ error: 'Error al obtener receta' });
    }
});

router.get('/', async (req, res) => {
    try {
        res.json(await searchRecipes(req.query));
    } catch (error) {
        console.error('Error al buscar recetas:', error);
        res.status(error.status || 500).json({
            error: error.message || 'Error al buscar recetas'
        });
    }
});

export default router;
