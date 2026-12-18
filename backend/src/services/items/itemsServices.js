// Importation de l'URL publique après suppression des slashs finaux.
import { apiPublicUrl } from "../../config/env.js";

// Importation de la fonction de création des erreurs HTTP.
import { createHttpError } from "../../utils/errors.js";

// Importation du repository liés à la gestion des butins.
import * as itemsRepository from "../../repositories/items/itemsRepository.js";

// Importation du services liés à l'upload des images des butins.
import * as uploadItemImageServices from "./uploadItemImageServices.js";

// GET /items
export const getAllItems = async () => {
    return itemsRepository.findAllItems();
};

// GET /items/:id
export const getItemById = async (itemId) => {

    const item = await itemsRepository.findItemById(itemId);

    if (!item) {
        throw createHttpError(404, "Objet introuvable");
    }

    return item;
};

// POST /items
export const createItem = async (itemData, image) => {

    if (!image) {
        throw createHttpError(400, "Une image est obligatoire pour créer un objet.");
    }

    let savedImage;

    try {

        const data = { ...itemData };

        savedImage = await uploadItemImageServices.saveItemImage(image, apiPublicUrl);

        data.image_url = savedImage.url;

        return await itemsRepository.createItem(data);

    } catch (error) {

        if (savedImage) {

            try {

                await uploadItemImageServices.removeItemImage(savedImage.filePath);

            } catch (cleanupError) {

                console.error("Impossible de supprimer l'image après l'échec de création du objet.", cleanupError);

                throw createHttpError(500, "L'objet n'a pas été créé et son image temporaire n'a pas pu être supprimée.");
            };
        }

        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Cet identifiant d'objet est déjà utilisé");
        }

        throw error;
    };
};

// PATCH /items/:id
export const updateItem = async (itemId, itemData, image) => {

    if (Object.keys(itemData).length === 0 && !image) {
        throw createHttpError(400, "Au moins un champ ou une image doit être fourni");
    }

    const item = await itemsRepository.findItemById(itemId);

    if (!item) {
        throw createHttpError(404, "Objet introuvable");
    }

    const updates = { ...itemData };
    const resultingType = updates.type ?? item.type;

    if (resultingType === "Potion") {

        const resultingEffectType = updates.effect_type !== undefined ? updates.effect_type : item.effect_type;
        const resultingEffectValue = updates.effect_value !== undefined ? updates.effect_value : item.effect_value;

        if (resultingEffectType === null || resultingEffectType === undefined ||
            resultingEffectValue === null || resultingEffectValue === undefined) {
            throw createHttpError(400, "Une potion doit avoir un type et une valeur d'effet.");
        }

    } else {

        if (updates.effect_type != null || updates.effect_value != null) {
            throw createHttpError(400, "Seules les potions peuvent avoir un effet.");
        }

        updates.effect_type = null;
        updates.effect_value = null;

    }

    let savedImage;
    let imageUnchanged = false;

    if (image) {

        imageUnchanged = await uploadItemImageServices.isSameItemImage(image, item.image_url, apiPublicUrl);

        if (imageUnchanged) {
            updates.image_url = item.image_url;
        } else {
            savedImage = await uploadItemImageServices.saveItemImage(image, apiPublicUrl);
            updates.image_url = savedImage.url;
        }
    }

    try {

        await itemsRepository.updateItem(itemId, updates);

    } catch (error) {
        
        if (savedImage) {

            try {

                await uploadItemImageServices.removeItemImage(savedImage.filePath);

            } catch (cleanupError) {

                console.error("Impossible de supprimer l'image après l'échec de mise à jour de l'objet.", cleanupError);

                throw createHttpError(500, "L'objet n'a pas été mis à jour et sa nouvelle image temporaire n'a pas pu être supprimée.");
            }
        }

        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Cet identifiant de l'objet est déjà utilisé");
        }

        throw error;
    };

    const updatedItem = await itemsRepository.findItemById(itemId);

    if (!updatedItem) {

        if (savedImage) {

            await uploadItemImageServices.removeItemImage(savedImage.filePath);

        }

        throw createHttpError(404, "Objet introuvable");
    }

    const imageChanged = updates.image_url !== undefined && updates.image_url !== item.image_url;

    let previousImageCleanupFailed = false;

    if (imageChanged && item.image_url) {

        try {

            await uploadItemImageServices.removeManagedItemImageByUrl(item.image_url, apiPublicUrl);

        } catch (cleanupError) {

            console.error("Impossible de supprimer l'ancienne image de l\'objet après son remplacement.", cleanupError);

            previousImageCleanupFailed = true;
        };
    }

    return { item: updatedItem, imageUnchanged, previousImageCleanupFailed };
};

// DELETE /items/:id
export const deleteItem = async (itemId) => {

    const item = await itemsRepository.findItemById(itemId);

    if (!item) {
        throw createHttpError(404, "Objet introuvable");
    }

    const deletion = await itemsRepository.deleteItem(itemId);

    if (!deletion.deleted) {
        throw createHttpError(404, "Objet introuvable");
    }

    let imageCleanupFailed = false;

    if (item.image_url) {

        try {

            await uploadItemImageServices.removeManagedItemImageByUrl(item.image_url, apiPublicUrl);

        } catch (error) {

            console.error("Le l'objet a été supprimé, mais son image n'a pas pu être supprimée.", error);

            imageCleanupFailed = true;
        };
    }

    return {
        imageCleanupFailed,
        deactivatedMonsters: deletion.deactivatedMonsters,
        deactivatedDungeons: deletion.deactivatedDungeons
    };
};
