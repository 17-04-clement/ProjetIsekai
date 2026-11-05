import * as lootsService from "../services/lootsServices.js";

import { successResponse } from "../utils/apiResponse.js";

// GET /loots
export const getAllLoots = async (req, res) => {
    const loots = await lootsService.getAllLoots();
    return successResponse(res, "Tous les loots ont été récupérés avec succès", loots);
};

// GET /loots/:id
export const getLootById = async (req, res) => {
    const loot = await lootsService.getLootById(req.params.id);
    return successResponse(res, "Le loot a été récupéré avec succès", loot);
};

// POST /loots
export const createLoot = async (req, res) => {
    const loot = await lootsService.createLoot(req.body, req.file);
    return successResponse(res, "Le loot a été créé avec succès", loot, 201);
};

// PATCH /loots/:id
export const updateLoot = async (req, res) => {
    const { loot, imageUnchanged, previousImageCleanupFailed } = await lootsService.updateLoot(
        req.params.id,
        req.body,
        req.file
    );
    const message = previousImageCleanupFailed
        ? "Le loot a été mis à jour, mais l'ancienne image n'a pas pu être supprimée du serveur."
        : (imageUnchanged
            ? "Le loot a été mis à jour. L'image étant identique, elle a été conservée."
            : "Le loot a été mis à jour avec succès");
    return successResponse(res, message, loot);
};

// DELETE /loots/:id
export const deleteLoot = async (req, res) => {
    const { imageCleanupFailed } = await lootsService.deleteLoot(req.params.id);
    const message = imageCleanupFailed
        ? "Le loot a été supprimé, mais son image n'a pas pu être supprimée du serveur."
        : "Le loot a été supprimé définitivement.";
    return successResponse(res, message, null);
};
