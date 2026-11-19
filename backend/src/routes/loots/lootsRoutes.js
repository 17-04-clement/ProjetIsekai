// Importation d'Express pour la création des routes.
import express from "express";

// Création du routeur des butins.
const router = express.Router();

// Importation des contrôleurs liés à la gestion des butins.
import * as lootsController from "../../controllers/loots/lootsControllers.js";

// Importation des middlewares d'authentification, d'administration et upload des images des butins.
import authMiddleware from "../../middleware/auth.js";
import adminMiddleware from "../../middleware/admin.js";
import uploadLootImage from "../../middleware/loots/uploadLootImage.js";

// Importation du middleware de validation des données.
import { validate } from "../../middleware/validate.js";

// Importation des schémas de validation des données des butins.
import {
    createLootSchema,
    lootIdSchema,
    updateLootSchema
} from "../../validators/loots/lootsSchema.js";

// Protection des route suivantes : authentification obligatoire.
router.use(authMiddleware);

// GET /loots
router.get(
    "/", // Route de récupération de tous les butins.
    lootsController.getAllLoots
);

// GET /loots/:id
router.get(
    "/:id", // Route de récupération de tous d'un butin par son identifiant.
    validate(lootIdSchema, "params"),
    lootsController.getLootById
);

// Protection des routes suivantes : droits administrateur.
router.use(adminMiddleware);

// POST /loots
router.post(
    "/", // Route de création d'un butin.
    uploadLootImage.single("image"),
    validate(createLootSchema),
    lootsController.createLoot
);

// PATCH /loots/:id
router.patch(
    "/:id",  // Route de modification d'un butin par son identifiant.
    validate(lootIdSchema, "params"),
    uploadLootImage.single("image"),
    validate(updateLootSchema),
    lootsController.updateLoot
);

// DELETE /loots/:id
router.delete(
    "/:id",  // Route de suppression d'un butin par son identifiant.
    validate(lootIdSchema, "params"),
    lootsController.deleteLoot
);

// Exportation du routeur de gestion des butins.
export default router;
