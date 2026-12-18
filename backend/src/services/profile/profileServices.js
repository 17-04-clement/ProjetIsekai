// Importation du hachage et vérification des mots de passe.
import bcrypt from "bcrypt";

// Importation de la fonction de création des erreurs HTTP.
import { createHttpError } from "../../utils/errors.js";

// Importation du repository liés à la gestion du profil utilisateur.
import * as profileRepository from "../../repositories/profile/profileRepository.js";
import * as itemsRepository from "../../repositories/items/itemsRepository.js"
import * as dungeonCombatRepository from "../../repositories/game/dungeonCombatRepository.js";

// Importation de la logique d'expérience / montée de niveau déjà utilisée par le combat (une seule source de vérité).
import { applyExperience, normalizeProgress } from "../game/dungeonCombatServices.js";

// GET /me
export const getProfileById = async (UserId) => {

    const user = await profileRepository.findById(UserId);

    if (!user) {
        throw createHttpError(404, "Utilisateur introuvable");
    };

    return user;
};

// PATCH /me/update
export const updateProfile = async (UserId, UserData) => {

    const allowedFields = [
        "lastname",
        "firstname",
        "email",
        "age",
        "story",
        "gender",
        "weapon",
        "class_user"
    ];

    const updates = {};

    if (UserData.email && await profileRepository.findByEmailExceptId(UserData.email, UserId)) {
        throw createHttpError(409, "Cette adresse email est déjà utilisée");
    }

    for (const field of allowedFields) {

        if (UserData[field] !== undefined) {

            const dbField = field === "class_user" ? "class" : field;

            updates[dbField] = UserData[field];
        }
    }

    try {

        if (updates.class !== undefined) {

            const result = await profileRepository.updateByIdWithClassChange(UserId, updates);

            if (result === "active_combat") {
                throw createHttpError(409, "Vous ne pouvez pas changer de classe pendant un combat. Terminez le donjon en cours d'abord.");
            }

        } else {
            await profileRepository.updateById(UserId, updates);
        }

    } catch (error) {
        // Cas rare : email déjà pris entre la vérification et la mise à jour.
        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Cette adresse email est déjà utilisée");
        }
        throw error;
    }

    return profileRepository.findById(UserId);
};

// PATCH /me/password
export const changePassword = async (UserId, PasswordData) => {

    const user = await profileRepository.findByIdWithPassword(UserId);

    if (!user) throw createHttpError(404, "Utilisateur introuvable");

    const isCurrentPasswordValid = await bcrypt.compare(PasswordData.currentPassword, user.password);

    if (!isCurrentPasswordValid) {
        throw createHttpError(401, "Mot de passe actuel incorrect");
    }

    const newPassword = await bcrypt.hash(PasswordData.newPassword, 10);

    await profileRepository.updatePassword(UserId, newPassword);
};

// DELETE /me/delete
export const deleteProfile = async (UserId, PasswordUser) => {

    const user = await profileRepository.findByIdWithPassword(UserId);

    if (!user) {
        throw createHttpError(404, "Utilisateur introuvable");
    }

    const isValid = await bcrypt.compare(PasswordUser, user.password);

    if (!isValid) {
        throw createHttpError(401, "Mot de passe incorrect");
    }

    return profileRepository.deleteById(UserId);
};

// GET ALL /me/inventory
export const getUserInventory = async (userId) => {

    const user = await profileRepository.findById(userId);

    if (!user) {
        throw createHttpError(404, "Utilisateur introuvable");
    }

    const inventory = await profileRepository.getAllUserInventory(userId);

    return inventory;
};

// GET by id /me/inventory/:itemId
export const getUserInventoryItem = async (userId, itemId) => {

    // Vérifier que l'item existe
    const item = await itemsRepository.findItemById(itemId);

    if (!item) {
        throw createHttpError(404, "Objet du jeu introuvable");
    }

    // Vérifier que l'objet existe dans l'inventaire du joueur.
    const existingItem = await profileRepository.findItemUserInventory(userId, itemId);

    if(!existingItem) {
        throw createHttpError(404, "Objet introuvable dans l'inventaire du joueur");
    }

    // Récupérer l'objet selectionné de l'inventaire du joueur.
    const itemInventory = await profileRepository.getUserInventoryItem(userId, existingItem.item_id);

    return itemInventory;
};

// PATCH /me/inventory/:itemId
export const removeItemQuantityFromInventory = async (userId, itemId, removeQuantity) => {

    // Vérifier que l'objet existe dans le jeu
    const item = await itemsRepository.findItemById(itemId);

    if (!item) {
        throw createHttpError(404, "Objet du jeu introuvable");
    }

    // Retirer la quantité de l'inventaire
    const result = await profileRepository.updateItemQuantityFromInventory(userId, itemId, removeQuantity);

    if (result === "not_found") {
        throw createHttpError(404, "Objet introuvable dans l'inventaire du joueur");
    }

    if (result === "insufficient") {
        throw createHttpError(400, "La quantité à enlever est insuffisante par rapport à la quantité dans l'inventaire du joueur");
    }
};

// POST /me/inventory/:itemId/sell
export const sellItemFromInventory = async (userId, itemId, quantity) => {

    const item = await itemsRepository.findItemById(itemId);

    if (!item) {
        throw createHttpError(404, "Objet du jeu introuvable");
    }

    const inventory = await profileRepository.sellItemFromInventory(userId, itemId, quantity);

    if (inventory === "not_found") {
        throw createHttpError(404, "Objet introuvable dans l'inventaire du joueur");
    }

    if (inventory === "insufficient") {
        throw createHttpError(400, "La quantité à vendre dépasse le stock de l'inventaire");
    }

    return inventory;
};

// POST /me/inventory/:itemId/use
export const useItemFromInventory = async (userId, itemId, quantity = 1) => {

    const parsedQuantity = Number(quantity);

    if (!Number.isSafeInteger(parsedQuantity) || parsedQuantity < 1) {
        throw createHttpError(400, "La quantité à utiliser doit être un entier positif");
    }

    return dungeonCombatRepository.withTransaction(async (connection) => {

        const inventoryItem = await profileRepository.findInventoryItemForUpdate(connection, userId, itemId);

        if (!inventoryItem) {
            throw createHttpError(404, "Objet introuvable dans l'inventaire du joueur");
        }

        if (parsedQuantity > Number(inventoryItem.quantity)) {
            throw createHttpError(400, "La quantité demandée dépasse votre stock");
        }

        if (inventoryItem.effect_type !== "grant_experience") {
            throw createHttpError(400, "Cet objet ne peut pas être utilisé");
        }

        const unitExperience = Number(inventoryItem.effect_value);

        if (!Number.isFinite(unitExperience) || unitExperience <= 0) {
            throw createHttpError(400, "L'effet de cet objet est invalide");
        }

        const experienceGained = unitExperience * parsedQuantity;

        // Évite de modifier le niveau / les stats du joueur au milieu d'un combat.
        const activeRun = await dungeonCombatRepository.findActiveRun(connection, userId);

        if (activeRun) {
            throw createHttpError(409, "Vous ne pouvez pas utiliser cet objet pendant un combat. Terminez le donjon en cours d'abord.");
        }

        const rawProgress = await dungeonCombatRepository.findProgress(connection, userId, { forUpdate: true });

        if (!rawProgress) {
            throw createHttpError(404, "Progression de jeu introuvable");
        }

        const progress = normalizeProgress(rawProgress);
        const previousLevel = progress.level;

        await applyExperience(connection, userId, progress, experienceGained);
        await dungeonCombatRepository.updateProgress(connection, userId, progress);
        await profileRepository.removeQuantityFromInventory(connection, userId, itemId, inventoryItem.quantity, parsedQuantity);

        return {
            experience_gained: experienceGained,
            levels_gained: progress.level - previousLevel,
            progress
        };
    });
};

// DELETE /me/inventory/:itemId
export const deleteItemToInventory = async (userId, item_id) => {

    // Vérifier que l'objet existe dans le jeu.
    const item = await itemsRepository.findItemById(item_id);

    if (!item) {
        throw createHttpError(404, "Objet du jeu introuvable");
    }

    // Vérifier que l'objet existe dans l'inventaire du joueur.
    const existingItem = await profileRepository.findItemUserInventory(userId, item_id);

    if(!existingItem) {
        throw createHttpError(404, "Objet introuvable dans l'inventaire du joueur");
    }

    // Supprimer l'objet de l'inventaire (toutes la quantité).
    await profileRepository.deleteItemToInventory(userId, item_id);
};
