import { Router } from 'express';
import { wrappedDataSchema } from '../schemas/wrapped.js';
import { getWrappedDataForUser } from '../services/github.js';
const router = Router();
router.get('/stats/:username', async (req, res) => {
    try {
        const data = await getWrappedDataForUser(req.params.username);
        const parsed = wrappedDataSchema.parse(data);
        res.json(parsed);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to load stats';
        const status = error instanceof Error && error.message.includes('rate limited')
            ? 429
            : error instanceof Error && error.message.includes('private')
                ? 403
                : error instanceof Error && error.message.includes('not found')
                    ? 404
                    : 500;
        res.status(status).json({ error: message });
    }
});
export default router;
