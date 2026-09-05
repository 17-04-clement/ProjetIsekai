import * as profileService from "../services/profileServices.js";

// GET /me
export const getProfile = async (req, res) => {
    res.json({ user: await profileService.getProfileById(req.user.userId) });
};

// PATCH /me/update
export const updateProfile = async (req, res) => {
    await profileService.updateProfile(req.user.userId, req.body);
    res.json({ message: "Profil mis à jour" });
}

// DELETE /me/delete
export const deleteProfile = async (req, res) => {
    await profileService.deleteProfile(req.user.userId, req.body.password);
    res.json({ message: "Utilisateur supprimé !"});
}
