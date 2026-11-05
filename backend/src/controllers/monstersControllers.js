import * as monstersService from "../services/monstersServices.js";

import { successResponse } from "../utils/apiResponse.js";

// GET /monsters
export const getAllMonsters = async (req, res) => {
    const monsters = await monstersService.getAllMonsters();
    return successResponse(res, "Tous les monstres ont été récupérés avec succès", monsters);
};

// GET /monsters/:id
export const getMonsterById = async (req, res) => {
    const monster = await monstersService.getMonsterById(req.params.id);
    return successResponse(res, "Le monstre a été récupéré avec succès", monster);
};

// GET /monsters/:id/loots
export const getMonsterLoots = async (req, res) => {
    const loots = await monstersService.getMonsterLoots(req.params.id);
    return successResponse(res, "Les butins du monstre ont été récupérés avec succès", loots);
};

// POST /monsters
export const createMonster = async (req, res) => {
    const monster = await monstersService.createMonster(req.body, req.file);
    return successResponse(res, "Le monstre a été créé avec succès", monster, 201);
};

// PATCH /monsters/:id
export const updateMonster = async (req, res) => {
    const { monster, imageUnchanged, previousImageCleanupFailed } = await monstersService.updateMonster(
        req.params.id,
        req.body,
        req.file
    );
    const message = previousImageCleanupFailed
        ? "Le monstre a été mis à jour, mais l'ancienne image n'a pas pu être supprimée du serveur."
        : (imageUnchanged
            ? "Le monstre a été mis à jour. L'image étant identique, elle a été conservée."
            : "Le monstre a été mis à jour avec succès");
    return successResponse(res, message, monster);
};

// DELETE /monsters/:id
export const deleteMonster = async (req, res) => {
    const { imageCleanupFailed } = await monstersService.deleteMonster(req.params.id);
    const message = imageCleanupFailed
        ? "Le monstre a été supprimé, mais son image n'a pas pu être supprimée du serveur."
        : "Le monstre a été supprimé définitivement.";
    return successResponse(res, message, null);
};
