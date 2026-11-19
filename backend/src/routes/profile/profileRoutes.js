// Importation d'Express pour la création des routes.
import express from "express";

// Création du routeur du profil utilisateur.
const router = express.Router();

// Importation des contrôleurs liés à la gestion du profil utilisateur.
import * as profileController from "../../controllers/profile/profileControllers.js";

// Importation du middleware d'authentification.
import authMiddleware from "../../middleware/auth.js";

// Importation du middleware de validation des données.
import { validate } from "../../middleware/validate.js";

// Importation des schémas de validation des données du profil utilisateur.
import {
    changePasswordSchema,
    deleteProfileSchema,
    updateProfileSchema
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

// Exportation du routeur du profil utilisateur.
export default router;
