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

// GET ALL /me/inventory
export const getUserInventory = async (req, res) => {

    const inventoryProfile = await profileService.getUserInventory(req.user.userId);

    return successResponse(res, "Récupération de votre inventaire de jeu récupéré avec succès", inventoryProfile);
};

// GET by id /me/inventory
export const getUserInventoryItem = async (req, res) => {

    const inventoryProfileItem = await profileService.getUserInventoryItem(req.user.userId, req.params.itemId);

    return successResponse(res, "Récupération de votre objet selectionné dans l'inventaire avec succès", inventoryProfileItem);
};

// PATCH /me/inventory/:itemId
export const removeItemQuantityFromInventory = async (req, res) => {

    await profileService.removeItemQuantityFromInventory(req.user.userId, req.params.itemId, req.body.removeQuantity);

    return successResponse(res, "La quantité de l'objet du jeu a bien été modifier (ou supprimer) avec succès");
};

// POST /me/inventory/:itemId/sell
export const sellItemFromInventory = async (req, res) => {

    const inventory = await profileService.sellItemFromInventory(req.user.userId, req.params.itemId, req.body.quantity);

    return successResponse(res, "Objet vendu contre la moitié du prix de vente en pièce d'or", inventory);
};

// POST /me/inventory/:itemId/use
export const useItemFromInventory = async (req, res) => {

    const quantity = req.body.quantity ?? 1;
    const result = await profileService.useItemFromInventory(req.user.userId, req.params.itemId, quantity);

    const label = quantity > 1 ? `${quantity} potions utilisées` : "Potion utilisée";

    return successResponse(res, `${label} : +${result.experience_gained} points d'expérience`, result);
};

// DELETE /me/inventory/:itemId
export const deleteItemToInventory = async (req, res) => {

    await profileService.deleteItemToInventory(req.user.userId, req.params.itemId);

    return successResponse(res, "L'objet du jeu a été supprimé entièrement de l'inventaire du joueur avec succès");
};
