// Importation d'Express pour la création des routes.
import express from "express";

// Le routeur hérite du paramètre :id défini sur sa route de montage.
const router = express.Router({ mergeParams: true });

// Importation du contrôleur et du validateur de l'identifiant du donjon.
import * as gameShopControllers from "../../controllers/game/gameShopControllers.js";

// Importation des middlewares d'authentification, d'administration et upload des images des butins.
import authMiddleware from "../../middleware/auth.js";
import adminMiddleware from "../../middleware/admin.js";

// Importation du middleware de validation des données.
import { validate } from "../../middleware/validate.js";

// Importation du schéma de validation de l'introduction du jeu.
import {
    gameShopCreateSchema,
    gameShopParamsSchema,
    gameShopUpdateSchema,
    gameShopBuyItemSchema
} from "../../validators/game/gameProgressSchema.js";

// Protection des route suivantes : authentification obligatoire.
router.use(authMiddleware);

// GET ALL /shop-inventory
router.get(
    "/", // Route de récupération de toutes les statistiques des donjons du joueur.
    gameShopControllers.getGameShopInventory
);

// GET ALL /shop-inventory/admin
router.get(
    "/admin",
    adminMiddleware,
    gameShopControllers.getGameShopInventoryForAdmin
);

// GET by id /shop-inventory/:itemId
router.get(
    "/:itemId",
    validate(gameShopParamsSchema, "params"),
    gameShopControllers.getGameShopInventoryByItemId
);

// GET by id /shop-inventory/admin/:itemId
router.get(
    "/admin/:itemId",
    adminMiddleware,
    validate(gameShopParamsSchema, "params"),
    gameShopControllers.getAdminGameShopInventoryByItemId
);

// POST /shop-inventory
router.post(
    "/",
    adminMiddleware,
    validate(gameShopCreateSchema),
    gameShopControllers.addGameShopInventoryItem
);

// PATCH /shop-inventory/:itemId
router.patch(
    "/:itemId",
    adminMiddleware,
    validate(gameShopParamsSchema, "params"),
    validate(gameShopUpdateSchema),
    gameShopControllers.updateGameShopInventoryByItemId
);

// PATCH /shop-inventory/buy/:itemId
router.patch(
    "/buy/:itemId",
    validate(gameShopParamsSchema, "params"),
    validate(gameShopBuyItemSchema, "body"),
    gameShopControllers.buyItemShop
);

// DELETE /shop-inventory/:itemId
router.delete(
    "/:itemId",
    adminMiddleware,
    validate(gameShopParamsSchema, "params"),
    gameShopControllers.deleteGameShopInventoryByItemId
);

// Exportation du routeur de gestion du combat en cours du joueur.
export default router;
