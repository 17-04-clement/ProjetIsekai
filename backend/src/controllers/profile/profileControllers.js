// Importation des services liés à la gestion du profil utilisateur.
import * as profileService from "../../services/profile/profileServices.js";

// Importation de l'utilitaire de standardisation des réponses HTTP en cas de succès.
import { successResponse } from "../../utils/apiResponse.js";

// GET /me
export const getProfile = async (req, res) => {

    const userProfile = await profileService.getProfileById(req.user.userId);

    return successResponse(res, "Profil récupéré avec succès", userProfile);
};

// PATCH /me/update
export const updateProfile = async (req, res) => {

    await profileService.updateProfile(req.user.userId, req.body);

    return successResponse(res, "Profil mis à jour");
};

// PATCH /me/password
export const changePassword = async (req, res) => {

    await profileService.changePassword(req.user.userId, req.body);

    return successResponse(res, "Mot de passe mis à jour");
};

// DELETE /me/delete
export const deleteProfile = async (req, res) => {

    await profileService.deleteProfile(req.user.userId, req.body.password);

    return successResponse(res, "Utilisateur supprimé !");
};
