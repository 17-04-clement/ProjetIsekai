import express from 'express';

import * as monstersController from '../controllers/monstersControllers.js';

import authMiddleware from '../middleware/auth.js';
import adminMiddleware from '../middleware/admin.js';
import uploadMonsterImage from '../middleware/uploadMonsterImage.js';
import { validate } from '../middleware/validate.js';

import {
    addMonsterLootsSchema,
    createMonsterSchema,
    monsterIdSchema,
    monsterLootIdsSchema,
    updateMonsterLootSchema,
    updateMonsterSchema
} from '../validators/monstersSchema.js';

const router = express.Router();

router.use(authMiddleware);

// GET /monsters
router.get('/', monstersController.getAllMonsters);

// GET /monsters/admin
router.get('/admin', adminMiddleware, monstersController.getAllMonstersForAdmin);

// GET /monsters/admin/:id/loots
router.get(
    '/admin/:id/loots',
    adminMiddleware,
    validate(monsterIdSchema, 'params'),
    monstersController.getMonsterLootsForAdmin
);

// GET /monsters/admin/:id
router.get(
    '/admin/:id',
    adminMiddleware,
    validate(monsterIdSchema, 'params'),
    monstersController.getMonsterByIdForAdmin
);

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

// POST /monsters/:id/loots
router.post(
    '/:id/loots',
    validate(monsterIdSchema, 'params'),
    validate(addMonsterLootsSchema, 'body'),
    monstersController.addMonsterLoots
);

// PATCH /monsters/:id/loots/:lootId
router.patch(
    '/:id/loots/:lootId',
    validate(monsterLootIdsSchema, 'params'),
    validate(updateMonsterLootSchema, 'body'),
    monstersController.updateMonsterLoot
);

// DELETE /monsters/:id/loots/:lootId
router.delete(
    '/:id/loots/:lootId',
    validate(monsterLootIdsSchema, 'params'),
    monstersController.deleteMonsterLoot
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
