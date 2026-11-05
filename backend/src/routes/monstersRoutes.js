import express from 'express';

import * as monstersController from '../controllers/monstersControllers.js';

import authMiddleware from '../middleware/auth.js';
import adminMiddleware from '../middleware/admin.js';
import uploadMonsterImage from '../middleware/uploadMonsterImage.js';
import { validate } from '../middleware/validate.js';

import { createMonsterSchema, monsterIdSchema, updateMonsterSchema } from '../validators/monstersSchema.js';

const router = express.Router();

router.use(authMiddleware);

// GET /monsters
router.get('/', monstersController.getAllMonsters);

// GET /monsters/:id/loots
router.get('/:id/loots', validate(monsterIdSchema, 'params'), monstersController.getMonsterLoots);

// GET /monsters/:id
router.get('/:id', validate(monsterIdSchema, 'params'), monstersController.getMonsterById);

router.use(adminMiddleware);

// POST /monsters
router.post(
    '/',
    uploadMonsterImage.single("image"),
    validate(createMonsterSchema, 'body'),
    monstersController.createMonster
);

// PATCH /monsters/:id
router.patch(
    '/:id',
    validate(monsterIdSchema, 'params'),
    uploadMonsterImage.single("image"),
    validate(updateMonsterSchema, 'body'),
    monstersController.updateMonster
);

// DELETE /monsters/:id
router.delete('/:id', validate(monsterIdSchema, 'params'), monstersController.deleteMonster);

export default router;
