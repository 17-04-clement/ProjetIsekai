// Importation de l'URL publique après suppression des slashs finaux.
import { apiPublicUrl } from "../../config/env.js";

// Importation de la fonction de création des erreurs HTTP.
import { createHttpError } from "../../utils/errors.js";

// Importation du repository liés à la gestion des donjons.
import * as dungeonsRepository from "../../repositories/dungeons/dungeonsRepository.js";
// Importation du repository liés à la gestion des monstres.
import * as monstersRepository from "../../repositories/monsters/monstersRepository.js";
// Importation du services liés à l'upload des images des donjons.
import * as uploadDungeonImageServices from "./uploadDungeonImageServices.js";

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

// GET /dungeons/admin/:id/monsters
export const getAdminDungeonMonsters = async (dungeonId) => {

    await getDungeonById(dungeonId, { includeInactive: true });

    return dungeonsRepository.findDungeonMonsters(dungeonId, { includeInactive: true });
};

// POST /dungeons/:id/monsters
export const addDungeonMonsters = async (dungeonId, monsterIds) => {

    await getDungeonById(dungeonId, { includeInactive: true });

    const existingMonsters = await monstersRepository.findMonstersByIds(monsterIds);

    if (existingMonsters.length !== monsterIds.length) {
        throw createHttpError(404, "Un ou plusieurs monstres sélectionnés sont introuvables");
    }

    if (existingMonsters.some((monster) => !monster.is_available)) {
        throw createHttpError(400, "Seuls les monstres disponibles peuvent être associés à un donjon.");
    }

    try {

        return await dungeonsRepository.addDungeonMonsters(dungeonId, monsterIds);

    } catch (error) {

        if (error.code === "MONSTER_UNAVAILABLE") {
            throw createHttpError(400, "Seuls les monstres disponibles peuvent être associés à un donjon.");
        }

        if (error.code === "ER_NO_REFERENCED_ROW_2") {
            throw createHttpError(404, "Le donjon ou le monstre est introuvable");
        }

        throw error;
    };
};

// DELETE /dungeons/:id/monsters/:position
export const deleteDungeonMonster = async (dungeonId, position) => {

    await getDungeonById(dungeonId, { includeInactive: true });

    const result = await dungeonsRepository.deleteDungeonMonster(dungeonId, position);

    if (!result) {
        throw createHttpError(404, "Cette association entre le monstre et le donjon est introuvable");
    }

    return result;
};

// PATCH /dungeons/:id/monsters/:position
export const updateDungeonMonsterPosition = async (dungeonId, currentPosition, newPosition) => {

    await getDungeonById(dungeonId, { includeInactive: true });

    const result = await dungeonsRepository.updateDungeonMonsterPosition(dungeonId, currentPosition, newPosition);

    if (result.notFound) {
        throw createHttpError(404, "Cette association entre le monstre et le donjon est introuvable");
    }

    if (result.invalidPosition) {
        throw createHttpError(400, `La nouvelle position doit être comprise entre 1 et ${result.maxPosition}.`);
    }

    return result;
};

// POST /dungeons
export const createDungeon = async (dungeonData, image) => {

    if (!image) {
        throw createHttpError(400, "Une image est obligatoire pour créer un donjon.");
    }

    let savedImage;

    try {

        savedImage = await uploadDungeonImageServices.saveDungeonImage(image, apiPublicUrl);

        return await dungeonsRepository.createDungeon({ ...dungeonData, image_url: savedImage.url, is_active: false });

    } catch (error) {

        if (savedImage) {

            try {

                await uploadDungeonImageServices.removeDungeonImage(savedImage.filePath);

            } catch (cleanupError) {

                console.error("Impossible de supprimer l'image après l'échec de création du donjon.", cleanupError);

                throw createHttpError(500, "Le donjon n'a pas été créé et son image temporaire n'a pas pu être supprimée.");
            };
        }

        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Cet identifiant de donjon est déjà utilisé");
        }

        throw error;
    };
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

    if (dungeonData.is_active === true && !dungeon.is_active && !await dungeonsRepository.hasDungeonMonsters(dungeonId)) {
        throw createHttpError(400, "Associez au moins un monstre disponible avant d'activer ce donjon.");
    }

    const updates = { ...dungeonData };

    let savedImage;
    let imageUnchanged = false;
    let previousImageCleanupFailed = false;

    if (image) {

        imageUnchanged = await uploadDungeonImageServices.isSameDungeonImage(image, dungeon.image_url, apiPublicUrl);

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

                throw createHttpError(500, "Le donjon n'a pas été mis à jour et sa nouvelle image temporaire n'a pas pu être supprimée.");
            };
        }

        throw error;
    };

    if (savedImage && dungeon.image_url) {

        try {

            await uploadDungeonImageServices.removeManagedDungeonImageByUrl(dungeon.image_url, apiPublicUrl);

        } catch (cleanupError) {

            console.error("Impossible de supprimer l'ancienne image du donjon après son remplacement.", cleanupError);

            previousImageCleanupFailed = true;
        };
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

            await uploadDungeonImageServices.removeManagedDungeonImageByUrl(dungeon.image_url, apiPublicUrl);

        } catch (error) {

            console.error("Le donjon a été supprimé, mais son image n'a pas pu être supprimée.", error);

            imageCleanupFailed = true;
        };
    }

    return { imageCleanupFailed };
};
