// Importation d'Express pour la création des routes.
import express from "express";

// Création du routeur des donjons.
const router = express.Router();

// Importation des contrôleurs liés à la gestion des donjons.
import * as dungeonsController from "../../controllers/dungeons/dungeonsControllers.js";

// Importation des middlewares d'authentification, d'administration et upload des images des donjons.
import authMiddleware from "../../middleware/auth.js";
import adminMiddleware from "../../middleware/admin.js";
import uploadDungeonImage from "../../middleware/dungeons/uploadDungeonImage.js";

// Importation du middleware de validation des données.
import { validate } from "../../middleware/validate.js";

// Importation des schémas de validation des données des donjons.
import {
    addDungeonMonsterSchema,
    createDungeonSchema,
    dungeonMonsterPositionSchema,
    dungeonIdSchema,
    updateDungeonSchema,
    updateDungeonMonsterPositionSchema
} from "../../validators/dungeons/dungeonsSchema.js";

// Protection des routes suivantes : authentification obligatoire.
router.use(authMiddleware);

// GET ALL /dungeons
router.get(
    "/", // Route de récupération de tous les donjons disponible.
    dungeonsController.getAllDungeons
);

// GET ALL /dungeons/admin
router.get(
    "/admin", // Route de récupération de tous les donjons disponibles et indisponibles.
    adminMiddleware,
    dungeonsController.getAllDungeonsForAdmin
);

// GET /dungeons/:id
router.get(
    "/:id", // Route de récupération d'un donjon disponible par son identifiant.
    validate(dungeonIdSchema, "params"),
    dungeonsController.getDungeonById
);

// GET /dungeons/admin/:id
router.get(
    "/admin/:id", // Route de récupération d'un donjon disponible ou indisponible par son identifiant.
    adminMiddleware,
    validate(dungeonIdSchema, "params"),
    dungeonsController.getDungeonByIdForAdmin
);

// GET /dungeons/:id/monsters
router.get(
    "/:id/monsters", // Route de récupération de tous les monstres associés à un donjon par son identifiant.
    validate(dungeonIdSchema, "params"),
    dungeonsController.getDungeonMonsters
);

// GET /dungeons/admin/:id/monsters
router.get(
    "/admin/:id/monsters", // Route de récupération de tous les monstres associés à un donjon, disponible ou indisponible, par son identifiant.
    adminMiddleware,
    validate(dungeonIdSchema, "params"),
    dungeonsController.getAdminDungeonMonsters
);

// Protection des routes suivantes : droits administrateur.
router.use(adminMiddleware);

// POST /dungeons
router.post(
    "/", // Route de création d'un donjon.
    uploadDungeonImage.single("image"),
    validate(createDungeonSchema),
    dungeonsController.createDungeon
);

// POST /dungeons/:id/monsters
router.post(
    "/:id/monsters", // Route d'ajout de monstres associés à un donjon par son identifiant.
    validate(dungeonIdSchema, "params"),
    validate(addDungeonMonsterSchema),
    dungeonsController.addDungeonMonster
);

// PATCH /dungeons/:id
router.patch(
    "/:id", // Route de modification d'un donjon par son identifiant.
    validate(dungeonIdSchema, "params"),
    uploadDungeonImage.single("image"),
    validate(updateDungeonSchema),
    dungeonsController.updateDungeon
);

// PATCH /dungeons/:id/monsters/:position
router.patch(
    "/:id/monsters/:position", // Route de modification de la position d'un monstre du donjon par son identifiant.
    validate(dungeonMonsterPositionSchema, "params"),
    validate(updateDungeonMonsterPositionSchema),
    dungeonsController.updateDungeonMonsterPosition
);

// DELETE /dungeons/:id
router.delete(
    "/:id", // Route de suppression d'un donjon par son identifiant (y compris les historiques de tables liés).
    validate(dungeonIdSchema, "params"),
    dungeonsController.permanentlyDeleteDungeon
);

// DELETE /dungeons/:id/monsters/:position
router.delete(
    "/:id/monsters/:position", // Route de suppression d'une position d'un monstre d'un donjon par son identifiant.
    validate(dungeonMonsterPositionSchema, "params"),
    dungeonsController.deleteDungeonMonster
);

// Exportation du routeur de gestion des donjons.
export default router;
