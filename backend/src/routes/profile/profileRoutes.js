// Importation d'Express pour la création des routes.
import express from "express";

// Création du routeur du profil utilisateur.
const router = express.Router();

// Importation des contrôleurs liés à la gestion du profil utilisateur.
import * as profileController from "../../controllers/profile/profileControllers.js";

// Importation de la route utilisateur (pour utilisé la route de la vente d'objet de son "inventaire", qui se passe dans le magasin...)
import userDungeonsRoutes from "./../game/userDungeonsRoutes.js";

// Importation du middleware d'authentification.
import authMiddleware from "../../middleware/auth.js";

// Importation du middleware de validation des données.
import { validate } from "../../middleware/validate.js";

// Importation des schémas de validation des données du profil utilisateur.
import {
    changePasswordSchema,
    deleteProfileSchema,
    updateProfileSchema,
    removeQuantityInventorySchema,
    sellInventoryItemParamsSchema,
    sellInventoryItemSchema,
    useInventoryItemBodySchema
} from "../../validators/users/userSchemas.js";

// Protection des route suivantes : authentification obligatoire.
router.use(authMiddleware);

// GET /me/
router.get(
    "/", // Route de récupération du profil de l'utilisateur connecté.
    profileController.getProfile
); 

// PATCH /me/update
router.patch(
    "/update", // Route de modification des informations du profil.
    validate(updateProfileSchema),
    profileController.updateProfile
); 

// PATCH /me/password
router.patch(
    "/password", // Route de modification du mot de passe du compte.
    validate(changePasswordSchema),
    profileController.changePassword
); 

// DELETE /me/delete
router.delete(
    "/delete", // Route de suppression du profil de l'utilisateur.
    validate(deleteProfileSchema),
    profileController.deleteProfile
);

// GET ALL /me/inventory
router.get(
    "/inventory", // Route de récupération de l'inventaire de l'utilisateur.
    profileController.getUserInventory
);

// GET by id /me/inventory
router.get(
    "/inventory/:itemId", // Route de récupération de l'objet sélectionné dans l'inventaire de l'utilisateur.
    profileController.getUserInventoryItem
);

// PATCH /me/inventory/:itemId
router.patch(
    "/inventory/:itemId", // Route de modification de la quantité de l'objet sélectionné dans l'inventaire de l'utilisateur (ou suppression de l'objet si la quantité est la même que dans la table).
    validate(removeQuantityInventorySchema),
    profileController.removeItemQuantityFromInventory
);

// POST /me/inventory/:itemId/sell
router.post(
    "/inventory/:itemId/sell",
    validate(sellInventoryItemParamsSchema, "params"),
    validate(sellInventoryItemSchema),
    profileController.sellItemFromInventory
);

// POST /me/inventory/:itemId/use
router.post(
    "/inventory/:itemId/use", // Route d'utilisation d'un objet consommable de l'inventaire (potion d'expérience).
    validate(sellInventoryItemParamsSchema, "params"),
    validate(useInventoryItemBodySchema, "body"),
    profileController.useItemFromInventory
);

// DELETE /me/inventory/:itemId
router.delete(
    "/inventory/:itemId", // Route de suppression de l'objet sélectionné dans l'inventaire de l'utilisateur.
    profileController.deleteItemToInventory
);

// Routes des stats du jeu du donjon joué par le joueur imbriquées sous /user-dungeons et protégées par authMiddleware.
router.use("/user-dungeons", userDungeonsRoutes);

// Exportation du routeur du profil utilisateur.
export default router;
