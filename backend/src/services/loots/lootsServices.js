// Importation de l'URL publique après suppression des slashs finaux.
import { apiPublicUrl } from "../../config/env.js";

// Importation de la fonction de création des erreurs HTTP.
import { createHttpError } from "../../utils/errors.js";

// Importation du repository liés à la gestion des butins.
import * as lootsRepository from "../../repositories/loots/lootsRepository.js";
// Importation du services liés à l'upload des images des butins.
import * as uploadLootImageServices from "./uploadLootImageServices.js";

// GET /loots
export const getAllLoots = async () => {
    return lootsRepository.findAllLoots();
};

// GET /loots/:id
export const getLootById = async (lootId) => {

    const loot = await lootsRepository.findLootById(lootId);

    if (!loot) {
        throw createHttpError(404, "Loot introuvable");
    }

    return loot;
};

// POST /loots
export const createLoot = async (lootData, image) => {

    if (!image) {
        throw createHttpError(400, "Une image est obligatoire pour créer un loot.");
    }

    let savedImage;

    try {

        const data = { ...lootData };

        savedImage = await uploadLootImageServices.saveLootImage(image, apiPublicUrl);

        data.image_url = savedImage.url;

        return await lootsRepository.createLoot(data);

    } catch (error) {

        if (savedImage) {

            try {

                await uploadLootImageServices.removeLootImage(savedImage.filePath);

            } catch (cleanupError) {

                console.error("Impossible de supprimer l'image après l'échec de création du loot.", cleanupError);

                throw createHttpError(500, "Le loot n'a pas été créé et son image temporaire n'a pas pu être supprimée.");
            };
        }

        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Cet identifiant de loot est déjà utilisé");
        }

        throw error;
    };
};

// PATCH /loots/:id
export const updateLoot = async (lootId, lootData, image) => {

    if (Object.keys(lootData).length === 0 && !image) {
        throw createHttpError(400, "Au moins un champ ou une image doit être fourni");
    }

    const loot = await lootsRepository.findLootById(lootId);

    if (!loot) {
        throw createHttpError(404, "Loot introuvable");
    }

    const updates = { ...lootData };

    let savedImage;
    let imageUnchanged = false;

    if (image) {

        imageUnchanged = await uploadLootImageServices.isSameLootImage(image, loot.image_url, apiPublicUrl);

        if (imageUnchanged) {
            updates.image_url = loot.image_url;
        } else {
            savedImage = await uploadLootImageServices.saveLootImage(image, apiPublicUrl);
            updates.image_url = savedImage.url;
        }
    }

    try {

        await lootsRepository.updateLoot(lootId, updates);

    } catch (error) {
        
        if (savedImage) {

            try {

                await uploadLootImageServices.removeLootImage(savedImage.filePath);

            } catch (cleanupError) {

                console.error("Impossible de supprimer l'image après l'échec de mise à jour du loot.", cleanupError);

                throw createHttpError(500, "Le loot n'a pas été mis à jour et sa nouvelle image temporaire n'a pas pu être supprimée.");
            }
        }

        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Cet identifiant de loot est déjà utilisé");
        }

        throw error;
    };

    const updatedLoot = await lootsRepository.findLootById(lootId);

    if (!updatedLoot) {

        if (savedImage) {

            await uploadLootImageServices.removeLootImage(savedImage.filePath);

        }

        throw createHttpError(404, "Loot introuvable");
    }

    const imageChanged = updates.image_url !== undefined && updates.image_url !== loot.image_url;

    let previousImageCleanupFailed = false;

    if (imageChanged && loot.image_url) {

        try {

            await uploadLootImageServices.removeManagedLootImageByUrl(loot.image_url, apiPublicUrl);

        } catch (cleanupError) {

            console.error("Impossible de supprimer l'ancienne image du loot après son remplacement.", cleanupError);

            previousImageCleanupFailed = true;
        };
    }

    return { loot: updatedLoot, imageUnchanged, previousImageCleanupFailed };
};

// DELETE /loots/:id
export const deleteLoot = async (lootId) => {

    const loot = await lootsRepository.findLootById(lootId);

    if (!loot) {
        throw createHttpError(404, "Loot introuvable");
    }

    const deletion = await lootsRepository.deleteLoot(lootId);

    if (!deletion.deleted) {
        throw createHttpError(404, "Loot introuvable");
    }

    let imageCleanupFailed = false;

    if (loot.image_url) {

        try {

            await uploadLootImageServices.removeManagedLootImageByUrl(loot.image_url, apiPublicUrl);
        } catch (error) {

            console.error("Le loot a été supprimé, mais son image n'a pas pu être supprimée.", error);

            imageCleanupFailed = true;
        };
    }

    return {
        imageCleanupFailed,
        deactivatedMonsters: deletion.deactivatedMonsters,
        deactivatedDungeons: deletion.deactivatedDungeons
    };
};
