// Importation d'Express pour la création des routes.
import express from "express";

// Création du routeur de gestion des mots de passe.
const router = express.Router();

// Importation des contrôleurs liés à la gestion des mots de passe.
import * as passwordController from "../../controllers/passwords/passwordControllers.js";

// Importation du middleware de validation des données.
import { validate } from "../../middleware/validate.js";

// Importation du schéma de validation de la réinitialisation du mot de passe.
import {
    forgotPasswordSchema,
    resetPasswordSchema
} from "../../validators/passwords/passwordSchemas.js";

// POST /forgot-password
router.post(
    "/forgot-password", // Route de demande de réinitialisation du mot de passe.
    validate(forgotPasswordSchema),
    passwordController.forgotPassword
); 

// POST /password/reset-password
router.post(
    "/reset-password", // Route de réinitialisation du mot de passe avec validation des données.
    validate(resetPasswordSchema),
    passwordController.resetPassword
); 

// Exportation du routeur de gestion des mots de passe.
export default router;
