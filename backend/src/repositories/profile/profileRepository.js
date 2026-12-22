// Importation de la configuration du pool de connexions à la base de données.
import db from "../../config/db.js";

// Importation du repository lié à un utilisateur.
import * as userRepository from "../users/userRepository.js";

// Importation de la fonction utilitaire des statistiques d'un utilisateur.
import { getStatsNextLevelForClass } from "../../utils/characterStats.js";

// Appelle les fonctions du userRepository
export const findById = userRepository.findById;

export const findByEmailExceptId = userRepository.findByEmailExceptId;

export const deleteById = async (userId) => userRepository.deleteById(userId);

// GET /me/password
export const findByIdWithPassword = async (userId) => {

    const [rows] = await db.query("SELECT id, password FROM users WHERE id = ?", [userId]);

    return rows[0] || null;
};

// PATCH /me/update (password)
export const updatePassword = async (userId, password) => {
    await db.query("UPDATE users SET password = ? WHERE id = ?", [password, userId]);
};

// PATCH /me/update
export const updateById = async (userId, updates) => {

    const entries = Object.entries(updates);

    if (entries.length === 0) return false;

    const fields = entries.map(([field]) => `${field} = ?`).join(", ");
    const values = entries.map(([, value]) => value);

    values.push(userId);

    const [result] = await db.query(`UPDATE users SET ${fields} WHERE id = ?`, values);

    return result.affectedRows > 0;
};

// PATCH /me/update
export const updateByIdWithClassChange = async (userId, updates) => {

    const connection = await db.getConnection();

    try {

        await connection.beginTransaction();

        const [rows] = await connection.query(
            `SELECT level
             FROM user_game_progress
             WHERE user_id = ?
             FOR UPDATE`,
            [userId]
        );

        if (!rows[0]) {
            throw new Error("La progression du compte est introuvable pendant le changement de classe.");
        }

        const [activeCombats] = await connection.query(
            "SELECT user_id FROM user_dungeon_combat WHERE user_id = ? FOR UPDATE",
            [userId]
        );

        if (activeCombats.length > 0) {
            await connection.rollback();
            return "active_combat";
        }

        const stats = getStatsNextLevelForClass(updates.class, Number(rows[0].level));

        const entries = Object.entries(updates);
        const assignments = entries.map(([field]) => `${field} = ?`);
        const values = entries.map(([, value]) => value);

        values.push(userId);

        const [result] = await connection.query(`UPDATE users SET ${assignments.join(", ")} WHERE id = ?`,values);

        await connection.query(
            "UPDATE user_game_progress SET health = ?, max_health = ?, attack = ?, defense = ? WHERE user_id = ?",
            [stats.max_health, stats.max_health, stats.attack, stats.defense, userId]
        );

        await connection.commit();

        return result.affectedRows > 0;

    } catch (error) {

        try {

            await connection.rollback();

        } catch (rollbackError) {
            console.error("Échec de l’annulation du changement de classe et de ses PV :", rollbackError);
        };

        throw error;

    } finally {
        connection.release();
    };
};

// GET ALL /me/inventory
export const getAllUserInventory = async (userId) => {

    const [rows] = await db.query(
        `SELECT user_inventory.user_id, user_inventory.item_id, user_inventory.quantity, items.name, items.description, items.sell_price, items.image_url, items.effect_type, items.effect_value
         FROM user_inventory
         INNER JOIN items ON items.id = user_inventory.item_id
         WHERE user_inventory.user_id = ?
         ORDER BY items.name`,
        [userId]
    );

    return rows;
};

// GET user by itemId /me/inventory/:itemId
export const getUserInventoryItem = async (userId, itemId) => {

    const [rows] = await db.query(
        `SELECT user_inventory.user_id, user_inventory.item_id, user_inventory.quantity, items.name, items.description, items.sell_price, items.image_url, items.effect_type, items.effect_value
         FROM user_inventory
         INNER JOIN items ON items.id = user_inventory.item_id
         WHERE user_inventory.user_id = ? AND user_inventory.item_id = ?`,
        [userId, itemId]
    );

    return rows[0] || null;
};

// GET item inventory /me/inventory/:itemId
export const findItemUserInventory = async (userId, itemId) => {

    const [rows] = await db.query(
        `SELECT id, user_id, item_id, quantity
         FROM user_inventory
         WHERE user_id = ? AND item_id = ?`,
        [userId, itemId]
    );

    return rows[0] || null;
};

// POST /me/inventory/:itemId/sell
export const sellItemFromInventory = async (userId, itemId, quantity) => {

    const connection = await db.getConnection();

    try {

        await connection.beginTransaction();

        const [progressRows] = await connection.query(
            "SELECT user_id FROM user_game_progress WHERE user_id = ? FOR UPDATE",
            [userId]
        );

        if (progressRows.length === 0) {
            throw new Error("La progression de jeu est introuvable pendant la vente d'un objet.");
        }

        const [rows] = await connection.query(
            `SELECT quantity
             FROM user_inventory
             WHERE user_id = ? AND item_id = ?
             FOR UPDATE`,
            [userId, itemId]
        );

        const ownedQuantity = Number(rows[0]?.quantity ?? 0);

        if (ownedQuantity === 0) {
            await connection.rollback();
            return "not_found";
        }

        if (quantity > ownedQuantity) {
            await connection.rollback();
            return "insufficient";
        }

        if (quantity === ownedQuantity) {
            await connection.query(
                "DELETE FROM user_inventory WHERE user_id = ? AND item_id = ?",
                [userId, itemId]
            );
        } else {
            await connection.query(
                `UPDATE user_inventory
                 SET quantity = quantity - ?
                 WHERE user_id = ? AND item_id = ?`,
                [quantity, userId, itemId]
            );
        }

        await connection.query(
            `UPDATE user_game_progress u
             JOIN items i ON i.id = ?
             SET u.gold = u.gold + (GREATEST(1, FLOOR(i.sell_price / 2)) * ?)
             WHERE u.user_id = ?`,
            [itemId, quantity, userId]
        );

        const [inventoryRows] = await connection.query(
            `SELECT user_inventory.user_id, user_inventory.item_id, user_inventory.quantity, items.name, items.description, items.sell_price, items.image_url, items.effect_type, items.effect_value
             FROM user_inventory
             INNER JOIN items ON items.id = user_inventory.item_id
             WHERE user_inventory.user_id = ?
             ORDER BY items.name`,
            [userId]
        );

        await connection.commit();
        return inventoryRows;

    } catch (error) {
        await connection.rollback();
        throw error;

    } finally {
        connection.release();
    };
};

// POST /me/inventory/:itemId/use
export const findInventoryItemForUpdate = async (connection, userId, itemId) => {

    const [rows] = await connection.query(
        `SELECT user_inventory.quantity, items.effect_type, items.effect_value
         FROM user_inventory
         INNER JOIN items ON items.id = user_inventory.item_id
         WHERE user_inventory.user_id = ? AND user_inventory.item_id = ?
         FOR UPDATE`,
        [userId, itemId]
    );

    return rows[0] || null;
};

// POST /me/inventory/:itemId/use (Retire la quantité utilisée, ou supprime la ligne si tout est consommé)
export const removeQuantityFromInventory = async (connection, userId, itemId, ownedQuantity, quantityToRemove = 1) => {

    if (Number(ownedQuantity) <= Number(quantityToRemove)) {

        await connection.query(
            "DELETE FROM user_inventory WHERE user_id = ? AND item_id = ?",
            [userId, itemId]
        );

        return;
    }

    await connection.query(
        "UPDATE user_inventory SET quantity = quantity - ? WHERE user_id = ? AND item_id = ?",
        [quantityToRemove, userId, itemId]
    );
};
