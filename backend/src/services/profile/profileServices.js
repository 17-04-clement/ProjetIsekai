// Importation du hachage et vérification des mots de passe.
import bcrypt from "bcrypt";

// Importation de la fonction de création des erreurs HTTP.
import { createHttpError } from "../../utils/errors.js";

// Importation du repository liés à la gestion du profil utilisateur.
import * as profileRepository from "../../repositories/profile/profileRepository.js";
import * as itemsRepository from "../../repositories/items/itemsRepository.js"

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

    if (updates.class !== undefined) {

        const result = await profileRepository.updateByIdWithClassChange(UserId, updates);

        if (result === "active_combat") {
            throw createHttpError(409, "Vous ne pouvez pas changer de classe pendant un combat. Terminez le donjon en cours d'abord.");
        }

    } else {
        await profileRepository.updateById(UserId, updates);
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
