// Importation de la fonction de création des erreurs HTTP.
import { createHttpError } from "../../utils/errors.js";

// Importation du repository liés à la gestion du jeu.
import * as gameShopRepository from "../../repositories/game/gameShopRepository.js";

// GET ALL /shop-inventory
export const getGameShopInventory = async ({ includeUnavailable = false } = {}) => {

    const gameShopInventory = await gameShopRepository.findShopInventory({ includeUnavailable });

    return gameShopInventory;
};

// GET by item_id /shop-inventory/:itemId
export const getGameShopInventoryByItemId = async (itemId, { includeUnavailable = false } = {}) => {

    const gameShopInventoryItem = await gameShopRepository.findItemShopInventoryByItemId(itemId, {
        includeUnavailable
    });

    if (!gameShopInventoryItem) {
        throw createHttpError(404, "Objet introuvable dans le magasin");
    }

    return gameShopInventoryItem;
};

// POST /shop-inventory
export const addGameShopInventoryItem = async (itemShopData) => {

    try {

        await gameShopRepository.addItemShopInventory(itemShopData);

    } catch (error) {

        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Cet objet est déjà présent dans le magasin");
        }

        if (error.code === "ER_NO_REFERENCED_ROW_2") {
            throw createHttpError(404, "Objet introuvable");
        }

        throw error;
    }

    const gameShopInventoryItem = await gameShopRepository.findItemShopInventoryByItemId(itemShopData.item_id, { includeUnavailable: true });

    if (!gameShopInventoryItem) {
        throw createHttpError(404, "Objet introuvable dans le magasin");
    }

    return gameShopInventoryItem;
};

// PATCH /shop-inventory/:itemId
export const updateGameShopInventoryByItemId = async (itemId, itemShopData) => {

    const existingItem = await gameShopRepository.findItemShopInventoryByItemId(itemId, {
        includeUnavailable: true
    });

    if (!existingItem) {
        throw createHttpError(404, "Objet introuvable dans le magasin");
    }

    await gameShopRepository.updateItemShopInventoryById(itemId, itemShopData);

    const updatedItem = await gameShopRepository.findItemShopInventoryByItemId(itemId, {
        includeUnavailable: true
    });

    if (!updatedItem) {
        throw createHttpError(404, "Objet introuvable dans le magasin");
    }

    return updatedItem;
};

// DELETE /shop-inventory/:itemId
export const deleteGameShopInventoryByItemId = async (itemId) => {

    const result = await gameShopRepository.deleteItemShopInventoryById(itemId);

    if (result.affectedRows === 0) {
        throw createHttpError(404, "Objet introuvable dans le magasin");
    }
};

// PATCH /shop-inventory/buy/:itemId
export const buyItemShop = async (userId, itemId, buyData) => {

    const quantity = buyData.quantity;

    if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 4294967295) {
        throw createHttpError(400, "La quantité doit être un entier positif inférieur ou égal à 4 294 967 295");
    }

    const result = await gameShopRepository.buyItemShop(userId, itemId, quantity);

    if (result.status === "ITEM_NOT_FOUND") {
        throw createHttpError(404, "Objet introuvable dans le magasin");
    }

    if (result.status === "ITEM_UNAVAILABLE") {
        throw createHttpError(400, "L'objet demandé n'est pas disponible");
    }

    if (result.status === "USER_NOT_FOUND") {
        throw createHttpError(404, "Joueur introuvable");
    }

    if (result.status === "NOT_ENOUGH_GOLD") {
        throw createHttpError(400, "Vous n'avez pas assez d'or");
    }

    if (result.status === "INVENTORY_LIMIT_EXCEEDED") {
        throw createHttpError(409, "La quantité maximale de cet objet dans votre inventaire serait dépassée");
    }

    return { success: true };
};
