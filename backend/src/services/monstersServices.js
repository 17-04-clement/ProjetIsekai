import * as monstersRepository from '../repositories/monstersRepository.js';
import * as uploadMonsterImageServices from './uploadMonsterImageServices.js';
import { apiPublicUrl } from "../config/env.js";
import { createHttpError } from "../utils/errors.js";

// GET /monsters
export const getAllMonsters = async () => {
    return monstersRepository.findAllMonsters();
};

// GET /monsters/:id
export const getMonsterById = async (monsterId) => {
    const monster = await monstersRepository.findMonsterById(monsterId);

    if (!monster) {
        throw createHttpError(404, 'Monstre introuvable');
    }

    return monster;
};

// GET /monsters/:id/loots
export const getMonsterLoots = async (monsterId) => {
    const monster = await monstersRepository.findMonsterById(monsterId);

    if (!monster) {
        throw createHttpError(404, 'Monstre introuvable');
    }

    return monstersRepository.findMonsterLoots(monsterId);
};

// POST /monsters
export const createMonster = async (monsterData, image) => {
    if (!image) {
        throw createHttpError(400, "Une image est obligatoire pour créer un monstre.");
    }

    let savedImage;

    try {
        savedImage = await uploadMonsterImageServices.saveMonsterImage(image, apiPublicUrl);
        return await monstersRepository.createMonster({
            ...monsterData,
            image_url: savedImage.url
        });
    } catch (error) {
        if (savedImage) {
            try {
                await uploadMonsterImageServices.removeMonsterImage(savedImage.filePath);
            } catch (cleanupError) {
                console.error("Impossible de supprimer l'image après l'échec de création du monstre.", cleanupError);
                throw createHttpError(
                    500,
                    "Le monstre n'a pas été créé et son image temporaire n'a pas pu être supprimée."
                );
            }
        }

        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Cet identifiant de monstre est déjà utilisé");
        }
        throw error;
    }
};

// PATCH /monsters/:id
export const updateMonster = async (monsterId, monsterData, image) => {
    const monster = await monstersRepository.findMonsterById(monsterId);

    if (!monster) {
        throw createHttpError(404, "Monstre introuvable");
    }

    let savedImage;
    const updates = { ...monsterData };
    let imageUnchanged = false;
    let previousImageCleanupFailed = false;

    if (image) {
        imageUnchanged = await uploadMonsterImageServices.isSameMonsterImage(
            image,
            monster.image_url,
            apiPublicUrl
        );

        if (!imageUnchanged) {
            savedImage = await uploadMonsterImageServices.saveMonsterImage(image, apiPublicUrl);
            updates.image_url = savedImage.url;
        }
    }

    try {
        await monstersRepository.updateMonster(monsterId, updates);
    } catch (error) {
        if (savedImage) {
            try {
                await uploadMonsterImageServices.removeMonsterImage(savedImage.filePath);
            } catch (cleanupError) {
                console.error("Impossible de supprimer l'image après l'échec de mise à jour du monstre.", cleanupError);
                throw createHttpError(
                    500,
                    "Le monstre n'a pas été mis à jour et sa nouvelle image temporaire n'a pas pu être supprimée."
                );
            }
        }

        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Cet identifiant de monstre est déjà utilisé");
        }
        throw error;
    }

    if (savedImage && monster.image_url) {
        try {
            await uploadMonsterImageServices.removeManagedMonsterImageByUrl(
                monster.image_url,
                apiPublicUrl
            );
        } catch (cleanupError) {
            console.error("Impossible de supprimer l'ancienne image du monstre après son remplacement.", cleanupError);
            previousImageCleanupFailed = true;
        }
    }

    return {
        monster: await monstersRepository.findMonsterById(monsterId),
        imageUnchanged,
        previousImageCleanupFailed
    };
};

// DELETE /monsters/:id
export const deleteMonster = async (monsterId) => {
    const monster = await monstersRepository.findMonsterById(monsterId);

    if (!monster) {
        throw createHttpError(404, "Monstre introuvable");
    }

    const deleted = await monstersRepository.deleteMonster(monsterId);

    if (!deleted) {
        throw createHttpError(404, "Monstre introuvable");
    }

    let imageCleanupFailed = false;
    if (monster.image_url) {
        try {
            await uploadMonsterImageServices.removeManagedMonsterImageByUrl(
                monster.image_url,
                apiPublicUrl
            );
        } catch (error) {
            console.error("Le monstre a été supprimé, mais son image n'a pas pu être supprimée.", error);
            imageCleanupFailed = true;
        }
    }

    return { imageCleanupFailed };
};
