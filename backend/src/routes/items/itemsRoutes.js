// Importation d'Express pour la création des routes.
import express from "express";

// Création du routeur des butins.
const router = express.Router();

// Importation des contrôleurs liés à la gestion des butins.
import * as itemsController from "../../controllers/items/itemsControllers.js";

// Importation des middlewares d'authentification, d'administration et upload des images des butins.
import authMiddleware from "../../middleware/auth.js";
import adminMiddleware from "../../middleware/admin.js";
import uploadItemImage from "../../middleware/items/uploadItemImage.js";

// Importation du middleware de validation des données.
import { validate } from "../../middleware/validate.js";

// Importation des schémas de validation des données des butins.
import {
    createItemSchema,
    itemIdSchema,
    updateItemSchema
} from "../../validators/items/itemsSchema.js";

// Protection des route suivantes : authentification obligatoire.
router.use(authMiddleware);

// GET /items
router.get(
    "/", // Route de récupération de tous les objets.
    itemsController.getAllItems
);

// GET /items/:id
router.get(
    "/:id", // Route de récupération de tous d'un objet par son identifiant.
    validate(itemIdSchema, "params"),
    itemsController.getItemById
);

// Protection des routes suivantes : droits administrateur.
router.use(adminMiddleware);

// POST /items
router.post(
    "/", // Route de création d'un butin.
    uploadItemImage.single("image"),
    validate(createItemSchema),
    itemsController.createItem
);

// PATCH /items/:id
router.patch(
    "/:id",  // Route de modification d'un objet par son identifiant.
    validate(itemIdSchema, "params"),
    uploadItemImage.single("image"),
    validate(updateItemSchema),
    itemsController.updateItem
);

// DELETE /items/:id
router.delete(
    "/:id",  // Route de suppression d'un objet par son identifiant.
    validate(itemIdSchema, "params"),
    itemsController.deleteItem
);

// Exportation du routeur de gestion des butins.
export default router;
