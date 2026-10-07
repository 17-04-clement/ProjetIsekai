import * as profileService from "../services/profileServices.js";

import { successResponse } from "../utils/apiResponse.js";

// GET /me
export const getProfile = async (req, res) => {
    return successResponse(res, "Profil récupéré avec succès", await profileService.getProfileById(req.user.userId));
};

// PATCH /me/update
export const updateProfile = async (req, res) => {
    await profileService.updateProfile(req.user.userId, req.body);
    return successResponse(res, "Profil mis à jour");
}

// PATCH /me/password
export const changePassword = async (req, res) => {
    await profileService.changePassword(req.user.userId, req.body);
    return successResponse(res, "Mot de passe mis à jour");
}

// DELETE /me/delete
export const deleteProfile = async (req, res) => {
    await profileService.deleteProfile(req.user.userId, req.body.password);
    return successResponse(res, "Utilisateur supprimé !");
}
