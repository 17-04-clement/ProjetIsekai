// Importation de la configuration du pool de connexions à la base de données.
import db from "../../config/db.js";

// Importation de la fonction, de désactivation d'un donjon, du repository lié à un donjon.
import { deactivateDungeonsWithoutAvailableMonsters } from "../dungeons/dungeonAvailabilityRepository.js";

// Constante des champs d'un butin.
const publicFields = "id, slug, name, type, sell_price, effect_type, effect_value, description, image_url, created_at, updated_at";

// GET /items
export const findAllItems = async () => {

    const [rows] = await db.query(
        `SELECT ${publicFields} FROM items ORDER BY id`
    );

    return rows;
};

// GET /items/:id
export const findItemById = async (itemId) => {

    const [rows] = await db.query(
        `SELECT ${publicFields} FROM items WHERE id = ?`,
        [itemId]
    );

    return rows[0] || null;
};

// POST /items
export const createItem = async (itemData) => {

    const { slug, name, type, sell_price, effect_type, effect_value, description, image_url } = itemData;

    const [result] = await db.query(
        `INSERT INTO items (
            slug, name, type, sell_price, effect_type, effect_value, description, image_url
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [slug, name, type, sell_price, effect_type ?? null, effect_value ?? null, description, image_url ?? null]
    );

    return result;
};

// PATCH /items/:id
export const updateItem = async (itemId, itemData) => {

    const allowedFields = ["slug", "name", "type", "sell_price", "effect_type", "effect_value", "description", "image_url"];

    const updates = Object.entries(itemData).filter(([field]) => allowedFields.includes(field));

    if (updates.length === 0) {
        return null;
    }

    const assignments = updates.map(([field]) => `${field} = ?`);
    assignments.push("updated_at = CURRENT_TIMESTAMP");

    const values = updates.map(([, value]) => value);
    values.push(itemId);

    const [result] = await db.query(
        `UPDATE items SET ${assignments.join(", ")} WHERE id = ?`,
        values
    );

    return result;
};

// DELETE /items/:id
export const deleteItem = async (itemId) => {

    const connection = await db.getConnection();

    let transactionStarted = false;

    try {

        await connection.beginTransaction();

        transactionStarted = true;

        const [associationRows] = await connection.query(
            "SELECT monster_id FROM monster_loots WHERE loot_id = ? ORDER BY monster_id",
            [itemId]
        );

        const monsterIds = associationRows.map(({ monster_id }) => Number(monster_id));

        if (monsterIds.length > 0) {

            const placeholders = monsterIds.map(() => "?").join(", ");

            await connection.query(
                `SELECT id FROM monsters WHERE id IN (${placeholders}) ORDER BY id FOR UPDATE`,
                monsterIds
            );
        }

        // Suppression de l'item dans tous les inventaires des joueurs
        await connection.query(
            "DELETE FROM user_inventory WHERE item_id = ?",
            [itemId]
        );

        const [result] = await connection.query(
            "DELETE FROM items WHERE id = ?",
            [itemId]
        );

        if (result.affectedRows === 0) {
            await connection.rollback();
            transactionStarted = false;
            return { deleted: false, deactivatedMonsters: 0 };
        }

        let deactivatedMonsters = 0;
        let deactivatedDungeons = 0;

        if (monsterIds.length > 0) {

            const placeholders = monsterIds.map(() => "?").join(", ");

            const [monstersWithoutLoots] = await connection.query(
                `SELECT monsters.id
                 FROM monsters
                 WHERE monsters.id IN (${placeholders})
                   AND NOT EXISTS (
                       SELECT 1 FROM monster_loots
                       WHERE monster_loots.monster_id = monsters.id
                   )`,
                monsterIds
            );

            const monsterIdsWithoutLoots = monstersWithoutLoots.map(({ id }) => Number(id));

            if (monsterIdsWithoutLoots.length > 0) {

                const unavailablePlaceholders = monsterIdsWithoutLoots.map(() => "?").join(", ");

                const [updateResult] = await connection.query(
                    `UPDATE monsters
                     SET is_available = FALSE, updated_at = CURRENT_TIMESTAMP
                     WHERE id IN (${unavailablePlaceholders})
                       AND is_available = TRUE`,
                    monsterIdsWithoutLoots
                );

                deactivatedMonsters = updateResult.affectedRows;

                const [dungeonRows] = await connection.query(
                    `SELECT DISTINCT dungeon_id
                     FROM dungeon_monsters
                     WHERE monster_id IN (${unavailablePlaceholders})`,
                    monsterIdsWithoutLoots
                );

                deactivatedDungeons = await deactivateDungeonsWithoutAvailableMonsters(
                    connection,
                    dungeonRows.map(({ dungeon_id }) => dungeon_id)
                );
            }
        }

        await connection.commit();

        transactionStarted = false;

        return { deleted: true, deactivatedMonsters, deactivatedDungeons };

    } catch (error) {

        if (transactionStarted) {
            await connection.rollback();
        }

        throw error;

    } finally {
        connection.release();
    };
};
