// Importation de la configuration du pool de connexions à la base de données.
import db from "../../config/db.js";

// Importation de la fonction, de désactivation d'un donjon, du repository lié à un donjon.
import { deactivateDungeonsWithoutAvailableMonsters } from "../dungeons/dungeonAvailabilityRepository.js";

// Constante des champs d'un butin.
const publicFields = "id, slug, name, description, image_url, created_at, updated_at";

// GET /loots
export const findAllLoots = async () => {

    const [rows] = await db.query(
        `SELECT ${publicFields} FROM loots ORDER BY id`
    );

    return rows;
};

// GET /loots/:id
export const findLootById = async (lootId) => {

    const [rows] = await db.query(
        `SELECT ${publicFields} FROM loots WHERE id = ?`,
        [lootId]
    );

    return rows[0] || null;
};

// POST /loots
export const createLoot = async (lootData) => {

    const { slug, name, description, image_url } = lootData;

    const [result] = await db.query(
        `INSERT INTO loots (slug, name, description, image_url)
         VALUES (?, ?, ?, ?)`,
        [slug, name, description, image_url ?? null]
    );

    return result;
};

// PATCH /loots/:id
export const updateLoot = async (lootId, lootData) => {

    const allowedFields = ["slug", "name", "description", "image_url"];

    const updates = Object.entries(lootData)
        .filter(([field]) => allowedFields.includes(field));

    if (updates.length === 0) {
        return null;
    }

    const assignments = updates.map(([field]) => `${field} = ?`);
    assignments.push("updated_at = CURRENT_TIMESTAMP");

    const values = updates.map(([, value]) => value);
    values.push(lootId);

    const [result] = await db.query(
        `UPDATE loots SET ${assignments.join(", ")} WHERE id = ?`,
        values
    );

    return result;
};

// DELETE /loots/:id
export const deleteLoot = async (lootId) => {

    const connection = await db.getConnection();

    let transactionStarted = false;

    try {

        await connection.beginTransaction();

        transactionStarted = true;

        const [associationRows] = await connection.query(
            "SELECT monster_id FROM monster_loots WHERE loot_id = ? ORDER BY monster_id",
            [lootId]
        );

        const monsterIds = associationRows.map(({ monster_id }) => Number(monster_id));

        if (monsterIds.length > 0) {

            const placeholders = monsterIds.map(() => "?").join(", ");

            await connection.query(
                `SELECT id FROM monsters WHERE id IN (${placeholders}) ORDER BY id FOR UPDATE`,
                monsterIds
            );
        }

        const [result] = await connection.query(
            "DELETE FROM loots WHERE id = ?",
            [lootId]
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
