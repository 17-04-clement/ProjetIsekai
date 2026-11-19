// Importation des services liés à la gestion des mots de passe.
import * as passwordService from "../../services/passwords/passwordServices.js";

// Importation de l'utilitaire de standardisation des réponses HTTP en cas de succès.
import { successResponse } from "../../utils/apiResponse.js";

// POST /forgot-password
export const forgotPassword = async (req, res) => {

    await passwordService.forgotPassword(req.body.email);

    return successResponse(res, "Si cette adresse email correspond à un compte, un email de réinitialisation a été envoyé.");
};

// POST /password/reset-password
export const resetPassword = async (req, res) => {

    await passwordService.resetPassword(req.body.token, req.body.newPassword);

    return successResponse(res, "Mot de passe réinitialisé avec succès");
};
