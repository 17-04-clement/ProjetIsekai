import * as dungeonsRepository from "../repositories/dungeonsRepository.js";
import * as uploadDungeonImageServices from "./uploadDungeonImageServices.js";
import { apiPublicUrl } from "../config/env.js";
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

// GET /dungeons/:id/monsters
export const getDungeonMonsters = async (dungeonId) => {
    const dungeon = await dungeonsRepository.findDungeonById(dungeonId);

    if (!dungeon) {
        throw createHttpError(404, "Donjon introuvable");
    }

    return dungeonsRepository.findDungeonMonsters(dungeonId);
};

// POST /dungeons
export const createDungeon = async (dungeonData, image) => {
    if (!image) {
        throw createHttpError(400, "Une image est obligatoire pour créer un donjon.");
    }

    let savedImage;

    try {
        savedImage = await uploadDungeonImageServices.saveDungeonImage(image, apiPublicUrl);
        return await dungeonsRepository.createDungeon({
            ...dungeonData,
            image_url: savedImage.url
        });
    } catch (error) {
        if (savedImage) {
            try {
                await uploadDungeonImageServices.removeDungeonImage(savedImage.filePath);
            } catch (cleanupError) {
                console.error("Impossible de supprimer l'image après l'échec de création du donjon.", cleanupError);
                throw createHttpError(
                    500,
                    "Le donjon n'a pas été créé et son image temporaire n'a pas pu être supprimée."
                );
            }
        }

        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Cet identifiant de donjon est déjà utilisé");
        }
        throw error;
    }
};

// PATCH /dungeons/:id
export const updateDungeon = async (dungeonId, dungeonData, image) => {
    const dungeon = await dungeonsRepository.findDungeonById(dungeonId, { includeInactive: true });

    if (!dungeon) {
        throw createHttpError(404, "Donjon introuvable");
    }

    const goldMin = dungeonData.gold_min ?? dungeon.gold_min;
    const goldMax = dungeonData.gold_max ?? dungeon.gold_max;
    if (goldMin > goldMax) {
        throw createHttpError(400, "L'or minimum ne peut pas dépasser l'or maximum");
    }

    let savedImage;
    const updates = { ...dungeonData };
    let imageUnchanged = false;
    let previousImageCleanupFailed = false;

    if (image) {
        imageUnchanged = await uploadDungeonImageServices.isSameDungeonImage(
            image,
            dungeon.image_url,
            apiPublicUrl
        );

        if (!imageUnchanged) {
            savedImage = await uploadDungeonImageServices.saveDungeonImage(image, apiPublicUrl);
            updates.image_url = savedImage.url;
        }
    }

    try {
        await dungeonsRepository.updateDungeon(dungeonId, updates);
    } catch (error) {
        if (savedImage) {
            try {
                await uploadDungeonImageServices.removeDungeonImage(savedImage.filePath);
            } catch (cleanupError) {
                console.error("Impossible de supprimer l'image après l'échec de mise à jour du donjon.", cleanupError);
                throw createHttpError(
                    500,
                    "Le donjon n'a pas été mis à jour et sa nouvelle image temporaire n'a pas pu être supprimée."
                );
            }
        }
        throw error;
    }

    if (savedImage && dungeon.image_url) {
        try {
            await uploadDungeonImageServices.removeManagedDungeonImageByUrl(
                dungeon.image_url,
                apiPublicUrl
            );
        } catch (cleanupError) {
            console.error("Impossible de supprimer l'ancienne image du donjon après son remplacement.", cleanupError);
            previousImageCleanupFailed = true;
        }
    }

    return {
        dungeon: await dungeonsRepository.findDungeonById(dungeonId, { includeInactive: true }),
        imageUnchanged,
        previousImageCleanupFailed
    };
};

// DELETE /dungeons/:id
export const permanentlyDeleteDungeon = async (dungeonId) => {
    const dungeon = await dungeonsRepository.findDungeonById(dungeonId, { includeInactive: true });

    if (!dungeon) {
        throw createHttpError(404, "Donjon introuvable");
    }

    const deleted = await dungeonsRepository.deleteDungeon(dungeonId);

    if (!deleted) {
        throw createHttpError(404, "Donjon introuvable");
    }

    let imageCleanupFailed = false;
    if (dungeon.image_url) {
        try {
            await uploadDungeonImageServices.removeManagedDungeonImageByUrl(
                dungeon.image_url,
                apiPublicUrl
            );
        } catch (error) {
            console.error("Le donjon a été supprimé, mais son image n'a pas pu être supprimée.", error);
            imageCleanupFailed = true;
        }
    }

    return { imageCleanupFailed };
};
