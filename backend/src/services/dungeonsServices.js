import * as dungeonsRepository from "../repositories/dungeonsRepository.js";
import { createHttpError } from "../utils/errors.js";

// GET /dungeons
export const getAllDungeons = async (includeInactive = false) => {
    return dungeonsRepository.findAllDungeons({ includeInactive });
};

// GET /dungeons/:id
export const getDungeonById = async (dungeonId, { includeInactive = false } = {}) => {
    const dungeon = await dungeonsRepository.findDungeonById(dungeonId, { includeInactive });

    if (!dungeon) {
        throw createHttpError(404, "Donjon introuvable");
    }
    return dungeon;
};

// POST /dungeons
export const createDungeon = async (dungeonData) => {
    try {
        return await dungeonsRepository.createDungeon(dungeonData);
    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Cet identifiant de donjon est déjà utilisé");
        }
        throw error;
    }
};

// PATCH /dungeons/:id
export const updateDungeon = async (dungeonId, dungeonData) => {
    const dungeon = await dungeonsRepository.findDungeonById(dungeonId, { includeInactive: true });

    if (!dungeon) {
        throw createHttpError(404, "Donjon introuvable");
    }

    await dungeonsRepository.updateDungeon(dungeonId, dungeonData);

    return dungeonsRepository.findDungeonById(dungeonId, { includeInactive: true });
};

// DELETE /dungeons/:id
export const permanentlyDeleteDungeon = async (dungeonId) => {
    const deleted = await dungeonsRepository.deleteDungeon(dungeonId);
    
    if (!deleted) {
        throw createHttpError(404, "Donjon introuvable");
    }
};
