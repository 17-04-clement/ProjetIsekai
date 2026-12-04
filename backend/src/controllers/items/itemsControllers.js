// Importation des services liés à la gestion des butins.
import * as itemsService from "../../services/items/itemsServices.js";

// Importation de l'utilitaire de standardisation des réponses HTTP en cas de succès.
import { successResponse } from "../../utils/apiResponse.js";

// GET /items
export const getAllItems = async (req, res) => {

    const items = await itemsService.getAllItems();

    return successResponse(res, "Tous les objets ont été récupérés avec succès", items);
};

// GET /items/:id
export const getItemById = async (req, res) => {

    const item = await itemsService.getItemById(req.params.id);

    return successResponse(res, "L'objet a été récupéré avec succès", item);
};

// POST /items
export const createItem = async (req, res) => {

    const item = await itemsService.createItem(req.body, req.file);

    return successResponse(res, "L'objet a été créé avec succès", item, 201);
};

// PATCH /items/:id
export const updateItem = async (req, res) => {

    const { item, imageUnchanged, previousImageCleanupFailed } = await itemsService.updateItem(req.params.id, req.body, req.file);

    const message = previousImageCleanupFailed
        ? "L'objet a été mis à jour, mais l'ancienne image n'a pas pu être supprimée du serveur."
        : (imageUnchanged ? "L'objet a été mis à jour. L'image étant identique, elle a été conservée." : "L'objet a été mis à jour avec succès");

    return successResponse(res, message, item);
};

// DELETE /items/:id
export const deleteItem = async (req, res) => {

    const { imageCleanupFailed, deactivatedMonsters, deactivatedDungeons } = await itemsService.deleteItem(req.params.id);

    const messages = ["L'objet a été supprimé définitivement."];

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
        messages.push("L'image de l'objet n'a toutefois pas pu être supprimée du serveur.");
    }

    return successResponse(res, messages.join(' '), { deactivatedMonsters, deactivatedDungeons });
};
