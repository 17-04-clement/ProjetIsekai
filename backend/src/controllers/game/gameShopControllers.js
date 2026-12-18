// Importation des services liés à la gestion du jeu.
import * as gameShopServices from "../../services/game/gameShopServices.js";

// Importation de l'utilitaire de standardisation des réponses HTTP en cas de succès.
import { successResponse } from "../../utils/apiResponse.js";

// GET ALL /shop-inventory
export const getGameShopInventory = async (req, res) => {

    const gameShopInventory = await gameShopServices.getGameShopInventory();

    return successResponse(res, "Inventaire du magasin de l'Isekai a été récupérées avec succès", gameShopInventory);
};

// GET ALL /shop-inventory/admin
export const getGameShopInventoryForAdmin = async (req, res) => {

    const gameShopInventory = await gameShopServices.getGameShopInventory({ includeUnavailable: true });

    return successResponse(res, "Tous les objets du magasin ont été récupérés avec succès", gameShopInventory);
};

// GET by item_id /shop-inventory/:itemId
export const getGameShopInventoryByItemId = async (req, res) => {

    const gameShopInventoryItem = await gameShopServices.getGameShopInventoryByItemId(req.params.itemId);

    return successResponse(res, "L'objet de l'inventaire du magasin de l'Isekai a été récupérées avec succès", gameShopInventoryItem);
};

// GET /shop-inventory/admin/:itemId
export const getAdminGameShopInventoryByItemId = async (req, res) => {

    const gameShopInventoryItem = await gameShopServices.getGameShopInventoryByItemId(req.params.itemId, { includeUnavailable: true });

    return successResponse(res, "L'objet du magasin a été récupéré avec succès", gameShopInventoryItem);
};

// POST /shop-inventory
export const addGameShopInventoryItem = async (req, res) => {

    const gameShopInventoryItem = await gameShopServices.addGameShopInventoryItem(req.body);

    return successResponse(res, "L'objet a été ajouté au magasin avec succès", gameShopInventoryItem, 201);
};

// PATCH /shop-inventory/:itemId
export const updateGameShopInventoryByItemId = async (req, res) => {

    const gameShopInventoryItem = await gameShopServices.updateGameShopInventoryByItemId(req.params.itemId, req.body);

    return successResponse(res, "L'objet du magasin a été mis à jour avec succès", gameShopInventoryItem);
};

// DELETE /shop-inventory/:itemId
export const deleteGameShopInventoryByItemId = async (req, res) => {

    await gameShopServices.deleteGameShopInventoryByItemId(req.params.itemId);

    return successResponse(res, "L'objet a été retiré du magasin", null);
};

// PATCH /shop-inventory/buy/:itemId
export const buyItemShop = async (req, res) => {

    await gameShopServices.buyItemShop(req.user.userId, req.params.itemId, req.body);

    return successResponse(res, "Achat de l'objet du magasin acheté avec succès", null);
};
