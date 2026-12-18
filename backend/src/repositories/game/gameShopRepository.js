// Importation de la configuration du pool de connexions à la base de données.
import db from "../../config/db.js";

const gameShopFields = `
    game_shop_inventory.item_id,
    game_shop_inventory.price,
    game_shop_inventory.is_available,
    game_shop_inventory.created_at,
    game_shop_inventory.updated_at
`;

// GET ALL /shop-inventory
export const findShopInventory = async ({ includeUnavailable = false } = {}) => {

    const availabilityFilter = includeUnavailable ? "" : "WHERE game_shop_inventory.is_available = TRUE";

    const [rows] = await db.query(
        `SELECT ${gameShopFields}, items.name, items.description, items.image_url
         FROM game_shop_inventory
        INNER JOIN items ON items.id = game_shop_inventory.item_id
        ${availabilityFilter}`
    );

    return rows;
};

// GET by item_id /shop-inventory/:itemId
export const findItemShopInventoryByItemId = async (itemId, { includeUnavailable = false } = {}) => {

    const availabilityFilter = includeUnavailable ? "" : "AND game_shop_inventory.is_available = TRUE";

    const [rows] = await db.query(
        `SELECT ${gameShopFields}, items.name, items.description, items.image_url
         FROM game_shop_inventory
         INNER JOIN items ON items.id = game_shop_inventory.item_id
         WHERE game_shop_inventory.item_id = ?
         ${availabilityFilter}`,
        [itemId]
    );

    return rows[0] || null;
};

// POST /shop-inventory
export const addItemShopInventory = async (itemShopData) => {

    const { item_id, is_available } = itemShopData;

    const [result] = await db.query(
        `INSERT INTO game_shop_inventory (item_id, price, is_available)
         SELECT id, sell_price, ?
         FROM items
         WHERE id = ?`,
        [is_available ?? false, item_id]
    );

    return result;
};

// PATCH /shop-inventory/:itemId
export const updateItemShopInventoryById = async (itemId, itemShopData) => {

    const allowedFields = ["price", "is_available"];

    const updates = Object.entries(itemShopData).filter(([field]) => allowedFields.includes(field));

    if (updates.length === 0) {
        return null;
    }

    const assignments = updates.map(([field]) => `${field} = ?`);
    assignments.push("updated_at = CURRENT_TIMESTAMP");

    const values = updates.map(([, value]) => value);
    values.push(itemId);

    const [result] = await db.query(
        `UPDATE game_shop_inventory
         SET ${assignments.join(", ")}
         WHERE item_id = ?`,
        values
    );

    return result;
};

// DELETE /shop-inventory/:itemId
export const deleteItemShopInventoryById = async (itemId) => {

    const [result] = await db.query(
        "DELETE FROM game_shop_inventory WHERE item_id = ?",
        [itemId]
    );

    return result;
};

// PATCH /shop-inventory/buy/:itemId
export const buyItemShop = async (userId, itemId, quantity) => {

    const connection = await db.getConnection();
    let transactionStarted = false;

    try {

        await connection.beginTransaction();
        transactionStarted = true;

        const rollbackWithStatus = async (status) => {
            await connection.rollback();
            transactionStarted = false;
            return { status };
        };

        const [shopRows] = await connection.query(
            `SELECT price, is_available
             FROM game_shop_inventory
             WHERE item_id = ?
             FOR UPDATE`,
            [itemId]
        );

        if (shopRows.length === 0) {
            return rollbackWithStatus("ITEM_NOT_FOUND");
        }

        if (Number(shopRows[0].is_available) !== 1) {
            return rollbackWithStatus("ITEM_UNAVAILABLE");
        }

        // Verrouiller la progression du joueur
        const [progressRows] = await connection.query(
            `SELECT gold
             FROM user_game_progress
             WHERE user_id = ?
             FOR UPDATE`,
            [userId]
        );

        if (progressRows.length === 0) {
            return rollbackWithStatus("USER_NOT_FOUND");
        }

        const [inventoryRows] = await connection.query(
            `SELECT quantity
             FROM user_inventory
             WHERE user_id = ? AND item_id = ?
             FOR UPDATE`,
            [userId, itemId]
        );

        const currentQuantity = Number(inventoryRows[0]?.quantity ?? 0);

        if (currentQuantity + quantity > 4294967295) {
            return rollbackWithStatus("INVENTORY_LIMIT_EXCEEDED");
        }

        const totalPrice = BigInt(shopRows[0].price) * BigInt(quantity);

        if (BigInt(progressRows[0].gold) < totalPrice) {
            return rollbackWithStatus("NOT_ENOUGH_GOLD");
        }

        // Retirer l'or
        await connection.query(
            `UPDATE user_game_progress
             SET gold = gold - ?
             WHERE user_id = ?`,
            [Number(totalPrice), userId]
        );

        // Ajouter l'objet à l'inventaire
        await connection.query(
            `INSERT INTO user_inventory (user_id, item_id, quantity)
             VALUES (?, ?, ?)
             ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)`,
            [userId, itemId, quantity]
        );

        await connection.commit();
        transactionStarted = false;

        return { status: "SUCCESS" };

    } catch (error) {

        if (transactionStarted) {
            await connection.rollback();
        }

        throw error;

    } finally {
        connection.release();
    };
};
