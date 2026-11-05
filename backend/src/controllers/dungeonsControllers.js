import * as dungeonsService from '../services/dungeonsServices.js';

import { successResponse } from '../utils/apiResponse.js';

// GET /dungeons
export const getAllDungeons = async (req, res) => {
    const dungeons = await dungeonsService.getAllDungeons();
    return successResponse(res, "Tous les donjons ont été récupérés avec succès", dungeons);
};

// GET /dungeons/admin
export const getAllDungeonsForAdmin = async (req, res) => {
    const dungeons = await dungeonsService.getAllDungeons(true);
    return successResponse(res, "Les donjons actif ont été récupérés avec succès", dungeons);
};

// GET /dungeons/:id
export const getDungeonById = async (req, res) => {
    const dungeon = await dungeonsService.getDungeonById(req.params.id);
    return successResponse(res, "Le donjon à été récupéré avec succès", dungeon);
};

// GET /dungeons/:id/monsters
export const getDungeonMonsters = async (req, res) => {
    const monsters = await dungeonsService.getDungeonMonsters(req.params.id);
    return successResponse(res, "Les monstres du donjon ont été récupérés avec succès", monsters);
};

// GET /dungeons/admin/:id
export const getDungeonByIdForAdmin = async (req, res) => {
    const dungeon = await dungeonsService.getDungeonById(req.params.id, { includeInactive: true });
    return successResponse(res, "Le donjon a été récupéré avec succès", dungeon);
};

// POST /dungeons
export const createDungeon = async (req, res) => {
    const dungeon = await dungeonsService.createDungeon(req.body, req.file);
    return successResponse(res, "Le donjon a été créé avec succès", dungeon, 201);
};

// PATCH /dungeons/:id
export const updateDungeon = async (req, res) => {
    const { dungeon, imageUnchanged, previousImageCleanupFailed } = await dungeonsService.updateDungeon(
        req.params.id,
        req.body,
        req.file
    );
    const message = previousImageCleanupFailed
        ? "Le donjon a été mis à jour, mais l'ancienne image n'a pas pu être supprimée du serveur."
        : (imageUnchanged
            ? "Le donjon a été mis à jour. L'image étant identique, elle a été conservée."
            : "Le donjon a été mis à jour avec succès");
    return successResponse(res, message, dungeon);
};

// DELETE /dungeons/:id (supprime définitivement le donjon et les historiques liés)
export const permanentlyDeleteDungeon = async (req, res) => {
    const { imageCleanupFailed } = await dungeonsService.permanentlyDeleteDungeon(req.params.id);
    const message = imageCleanupFailed
        ? "Le donjon a été supprimé, mais son image n'a pas pu être supprimée du serveur."
        : "Le donjon a été supprimé définitivement et les historiques liés ont été effacés.";
    return successResponse(res, message, null);
};
