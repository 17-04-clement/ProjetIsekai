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

// GET /dungeons/admin/:id
export const getDungeonByIdForAdmin = async (req, res) => {
    const dungeon = await dungeonsService.getDungeonById(req.params.id, { includeInactive: true });
    return successResponse(res, "Le donjon a été récupéré avec succès", dungeon);
};

// POST /dungeons
export const createDungeon = async (req, res) => {
    const dungeon = await dungeonsService.createDungeon(req.body);
    return successResponse(res, "Le donjon a été créé avec succès", dungeon, 201);
};

// PATCH /dungeons/:id
export const updateDungeon = async (req, res) => {
    const dungeon = await dungeonsService.updateDungeon(req.params.id, req.body);
    return successResponse(res, "Le donjon à été mis à jour avec succès", dungeon);
};

// DELETE /dungeons/:id (supprime définitivement le donjon et les historiques liés)
export const permanentlyDeleteDungeon = async (req, res) => {
    await dungeonsService.permanentlyDeleteDungeon(req.params.id);
    return successResponse(res, "Le donjon à été supprimé définitivement et les historiques liés ont été effacés", null);
};
