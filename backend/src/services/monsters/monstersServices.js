// Importation de l'URL publique après suppression des slashs finaux.
import { apiPublicUrl } from "../../config/env.js";

// Importation de la fonction de création des erreurs HTTP.
import { createHttpError } from "../../utils/errors.js";

// Importation du repository liés à la gestion des monstres.
import * as monstersRepository from '../../repositories/monsters/monstersRepository.js';
// Importation du repository liés à la gestion des butins.
import * as itemsRepository from '../../repositories/items/itemsRepository.js';
// Importation du services liés à l'upload des images des monstres.
import * as uploadMonsterImageServices from './uploadMonsterImageServices.js';

// GET /monsters
export const getAllMonsters = async () => {
    return monstersRepository.findAllMonsters();
};

// GET /monsters/admin
export const getAllMonstersForAdmin = async () => {
    return monstersRepository.findAllMonsters({ includeUnavailable: true });
};

// GET /monsters/:id
export const getMonsterById = async (monsterId) => {

    const monster = await monstersRepository.findMonsterById(monsterId);

    if (!monster) {
        throw createHttpError(404, 'Monstre introuvable');
    }

    return monster;
};

// GET /monsters/admin/:id
export const getMonsterByIdForAdmin = async (monsterId) => {

    const monster = await monstersRepository.findMonsterById(monsterId, { includeUnavailable: true });

    if (!monster) {
        throw createHttpError(404, "Monstre introuvable");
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

// GET /monsters/admin/:id/loots
export const getMonsterLootsForAdmin = async (monsterId) => {

    await getMonsterByIdForAdmin(monsterId);

    return monstersRepository.findAdminMonsterLoots(monsterId);
};

// POST /monsters/:id/loots
export const addMonsterLoots = async (monsterId, lootAssociations) => {

    await getMonsterByIdForAdmin(monsterId);

    const lootIds = lootAssociations.map(({ loot_id }) => loot_id);

    const existingItems = await Promise.all(lootIds.map((lootId) => itemsRepository.findItemById(lootId)));

    if (existingItems.some((loot) => !loot)) {
        throw createHttpError(404, "Un ou plusieurs objets sélectionnés sont introuvables");
    }

    const existingAssociationIds = await monstersRepository.findExistingMonsterLootIds(monsterId, lootIds);

    if (existingAssociationIds.length > 0) {
        throw createHttpError(409, "Un ou plusieurs butins sont déjà associés à ce monstre");
    }

    try {
    
        return await monstersRepository.addMonsterLoots(monsterId, lootAssociations);

    } catch (error) {

        if (error.code === "ER_NO_REFERENCED_ROW_2") {
            throw createHttpError(404, "Le monstre ou le butin est introuvable");
        }

        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Un ou plusieurs butins sont déjà associés à ce monstre");
        }

        throw error;
    };
};

// PATCH /monsters/:id/loots/:lootId
export const updateMonsterLoot = async (monsterId, lootId, lootData) => {

    await getMonsterByIdForAdmin(monsterId);

    if (lootData.quantity_min > lootData.quantity_max) {
        throw createHttpError(400, "La quantité minimale ne peut pas dépasser la quantité maximale");
    }

    const updated = await monstersRepository.updateMonsterLoot(monsterId, lootId, lootData);

    if (!updated) {
        throw createHttpError(404, "Cette association entre le monstre et le butin est introuvable");
    }

    return true;
};

// DELETE /monsters/:id/loots/:lootId
export const deleteMonsterLoot = async (monsterId, lootId) => {

    await getMonsterByIdForAdmin(monsterId);

    const result = await monstersRepository.deleteMonsterLoot(monsterId, lootId);

    if (!result) {
        throw createHttpError(404, "Cette association entre le monstre et l'objet du jeu est introuvable");
    }

    return result;
};

// POST /monsters
export const createMonster = async (monsterData, image) => {

    if (!image) {
        throw createHttpError(400, "Une image est obligatoire pour créer un monstre.");
    }

    let savedImage;

    try {

        savedImage = await uploadMonsterImageServices.saveMonsterImage(image, apiPublicUrl);
        return await monstersRepository.createMonster({ ...monsterData, image_url: savedImage.url });

    } catch (error) {

        if (savedImage) {

            try {

                await uploadMonsterImageServices.removeMonsterImage(savedImage.filePath);

            } catch (cleanupError) {

                console.error("Impossible de supprimer l'image après l'échec de création du monstre.", cleanupError);

                throw createHttpError(500, "Le monstre n'a pas été créé et son image temporaire n'a pas pu être supprimée.");
            };
        }

        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Cet identifiant de monstre est déjà utilisé");
        }

        throw error;
    };
};

// PATCH /monsters/:id
export const updateMonster = async (monsterId, monsterData, image) => {

    const monster = await monstersRepository.findMonsterById(monsterId, { includeUnavailable: true });

    if (!monster) {
        throw createHttpError(404, "Monstre introuvable");
    }

    if (monsterData.is_available === true
        && !monster.is_available
        && !await monstersRepository.hasMonsterLoots(monsterId)) {
        throw createHttpError(400, "Associez au moins un butin avant de rendre ce monstre disponible.");
    }

    const updates = { ...monsterData };

    let savedImage;
    let imageUnchanged = false;
    let previousImageCleanupFailed = false;

    if (image) {

        imageUnchanged = await uploadMonsterImageServices.isSameMonsterImage(image, monster.image_url, apiPublicUrl);

        if (!imageUnchanged) {
            savedImage = await uploadMonsterImageServices.saveMonsterImage(image, apiPublicUrl);
            updates.image_url = savedImage.url;
        }
    }

    let deactivatedDungeons;

    try {

        const updateResult = await monstersRepository.updateMonster(monsterId, updates);

        deactivatedDungeons = updateResult.deactivatedDungeons ?? 0;

    } catch (error) {

        if (savedImage) {

            try {

                await uploadMonsterImageServices.removeMonsterImage(savedImage.filePath);

            } catch (cleanupError) {

                console.error("Impossible de supprimer l'image après l'échec de mise à jour du monstre.", cleanupError);

                throw createHttpError(500, "Le monstre n'a pas été mis à jour et sa nouvelle image temporaire n'a pas pu être supprimée.");
            };
        }

        if (error.code === "MONSTER_WITHOUT_LOOTS") {
            throw createHttpError(400, "Associez au moins un objet du jeu avant de rendre ce monstre disponible.");
        }

        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Cet identifiant de monstre est déjà utilisé");
        }

        throw error;
    };

    if (savedImage && monster.image_url) {

        try {

            await uploadMonsterImageServices.removeManagedMonsterImageByUrl(monster.image_url, apiPublicUrl);

        } catch (cleanupError) {

            console.error("Impossible de supprimer l'ancienne image du monstre après son remplacement.", cleanupError);

            previousImageCleanupFailed = true;
        };
    }

    return {
        monster: await monstersRepository.findMonsterById(monsterId, { includeUnavailable: true }),
        imageUnchanged,
        previousImageCleanupFailed,
        deactivatedDungeons
    };
};

// DELETE /monsters/:id
export const deleteMonster = async (monsterId) => {

    const monster = await monstersRepository.findMonsterById(monsterId, { includeUnavailable: true });

    if (!monster) {
        throw createHttpError(404, "Monstre introuvable");
    }

    const deletion = await monstersRepository.deleteMonster(monsterId);

    if (!deletion.deleted) {
        throw createHttpError(404, "Monstre introuvable");
    }

    let imageCleanupFailed = false;

    if (monster.image_url) {

        try {

            await uploadMonsterImageServices.removeManagedMonsterImageByUrl(monster.image_url, apiPublicUrl);

        } catch (error) {

            console.error("Le monstre a été supprimé, mais son image n'a pas pu être supprimée.", error);

            imageCleanupFailed = true;
        };
    }

    return {
        imageCleanupFailed,
        deactivatedDungeons: deletion.deactivatedDungeons
    };
};
