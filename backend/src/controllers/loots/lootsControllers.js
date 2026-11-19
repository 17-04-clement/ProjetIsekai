// Importation des services liés à la gestion des butins.
import * as lootsService from "../../services/loots/lootsServices.js";

// Importation de l'utilitaire de standardisation des réponses HTTP en cas de succès.
import { successResponse } from "../../utils/apiResponse.js";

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

    const { loot, imageUnchanged, previousImageCleanupFailed } = await lootsService.updateLoot(req.params.id, req.body, req.file);

    const message = previousImageCleanupFailed
        ? "Le loot a été mis à jour, mais l'ancienne image n'a pas pu être supprimée du serveur."
        : (imageUnchanged ? "Le loot a été mis à jour. L'image étant identique, elle a été conservée." : "Le loot a été mis à jour avec succès");

    return successResponse(res, message, loot);
};

// DELETE /loots/:id
export const deleteLoot = async (req, res) => {

    const { imageCleanupFailed, deactivatedMonsters, deactivatedDungeons } = await lootsService.deleteLoot(req.params.id);

    const messages = ["Le loot a été supprimé définitivement."];

    if (deactivatedMonsters > 0) {
        messages.push(
            `${deactivatedMonsters} monstre${deactivatedMonsters > 1 ? 's' : ''} sans butin restant${deactivatedMonsters > 1 ? 's' : ''} ont été rendu${deactivatedMonsters > 1 ? 's' : ''} indisponible${deactivatedMonsters > 1 ? 's' : ''}.`
        );
    }

    if (deactivatedDungeons > 0) {
        messages.push(
            `${deactivatedDungeons} donjon${deactivatedDungeons > 1 ? 's' : ''} sans autre monstre disponible ${deactivatedDungeons > 1 ? 'ont été désactivés' : 'a été désactivé'}.`
        );
    }

    if (imageCleanupFailed) {
        messages.push("L'image du loot n'a toutefois pas pu être supprimée du serveur.");
    }

    return successResponse(res, messages.join(' '), { deactivatedMonsters, deactivatedDungeons });
};
