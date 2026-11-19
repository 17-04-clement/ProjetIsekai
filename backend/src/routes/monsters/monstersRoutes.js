// Importation d'Express pour la création des routes.
import express from 'express';

// Création du routeur des monstres.
const router = express.Router();

// Importation des contrôleurs liés à la gestion des monstres.
import * as monstersController from '../../controllers/monsters/monstersControllers.js';

// Importation des middlewares d'authentification, d'administration et upload des images des monstres.
import authMiddleware from '../../middleware/auth.js';
import adminMiddleware from '../../middleware/admin.js';
import uploadMonsterImage from '../../middleware/monsters/uploadMonsterImage.js';

// Importation du middleware de validation des données.
import { validate } from '../../middleware/validate.js';

// Importation des schémas de validation des données des monstres.
import {
    addMonsterLootsSchema,
    createMonsterSchema,
    monsterIdSchema,
    monsterLootIdsSchema,
    updateMonsterLootSchema,
    updateMonsterSchema
} from '../../validators/monsters/monstersSchema.js';

// Protection des routes suivantes : authentification obligatoire.
router.use(authMiddleware);

// GET /monsters
router.get(
    '/',  // Route de récupération de tous les monstres disponibles.
    monstersController.getAllMonsters
);

// GET /monsters/admin
router.get(
    '/admin', // Route de récupération de tous les monstres disponibles et indisponibles.
    adminMiddleware,
    monstersController.getAllMonstersForAdmin
);

// GET /monsters/:id
router.get(
    '/:id', // Route de récupération d'un monstre disponible par son identifiant.
    validate(monsterIdSchema, 'params'),
    monstersController.getMonsterById
);

// GET /monsters/admin/:id
router.get(
    '/admin/:id', // Route de récupération d'un monstre disponible ou indisponible par son identifiant.
    adminMiddleware,
    validate(monsterIdSchema, 'params'),
    monstersController.getMonsterByIdForAdmin
);

// GET /monsters/:id/loots
router.get(
    '/:id/loots', // Route de récupération de tous les butins associés à un monstre par son identifiant.
    validate(monsterIdSchema, 'params'),
    monstersController.getMonsterLoots
);

// GET /monsters/admin/:id/loots
router.get(
    '/admin/:id/loots', // Route de récupération de tous les butins associés à un monstre, disponible ou indisponible, par son identifiant.
    adminMiddleware,
    validate(monsterIdSchema, 'params'),
    monstersController.getMonsterLootsForAdmin
);

// Protection des routes suivantes : droits administrateur.
router.use(adminMiddleware);

// POST /monsters
router.post(
    '/', // Route de création d'un monstre.
    uploadMonsterImage.single("image"),
    validate(createMonsterSchema, 'body'),
    monstersController.createMonster
);

// POST /monsters/:id/loots
router.post(
    '/:id/loots', // Route d'ajout de butins associé à un monstre par son identifiant.
    validate(monsterIdSchema, 'params'),
    validate(addMonsterLootsSchema, 'body'),
    monstersController.addMonsterLoots
);

// PATCH /monsters/:id
router.patch(
    '/:id', // Route de modification d'un monstre par son identifiant.
    validate(monsterIdSchema, 'params'),
    uploadMonsterImage.single("image"),
    validate(updateMonsterSchema, 'body'),
    monstersController.updateMonster
);

// PATCH /monsters/:id/loots/:lootId
router.patch(
    '/:id/loots/:lootId', // Route de modification d'un butin par son identifiant, associé à un monstre par son identifiant.
    validate(monsterLootIdsSchema, 'params'),
    validate(updateMonsterLootSchema, 'body'),
    monstersController.updateMonsterLoot
);

// DELETE /monsters/:id
router.delete(
    '/:id', // Route de suppression d'un monstre par son identifiant (y compris les historiques de tables liés).
    validate(monsterIdSchema, 'params'),
    monstersController.deleteMonster
);

// DELETE /monsters/:id/loots/:lootId
router.delete(
    '/:id/loots/:lootId', // Route de suppression d'un des butins par son identifiant, associé à un monstre par son identifiant.
    validate(monsterLootIdsSchema, 'params'),
    monstersController.deleteMonsterLoot
);

// Exportation du routeur de gestion des monstres.
export default router;
