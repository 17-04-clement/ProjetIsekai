// Importation de la configuration du pool de connexions à la base de données.
import db from "../../config/db.js";

// Importation de la fonction, de désactivation d'un donjon, du repository lié à un donjon.
import { deactivateDungeonsWithoutAvailableMonsters } from "../dungeons/dungeonAvailabilityRepository.js";

// Constante des champs d'un monstre.
const publicFields = "id, slug, name, description, image_url, health, max_health, attack, defense, experience_reward, is_available, created_at, updated_at";

// Convertit la propriété is_available en booléen pour uniformiser les données du monstre
const normalizeMonster = (monster) => ({ ...monster, is_available: Number(monster.is_available) === 1 });

// GET /monsters
export const findAllMonsters = async ({ includeUnavailable = false } = {}) => {

    const availabilityClause = includeUnavailable ? "" : "WHERE is_available = TRUE";

    const [rows] = await db.query(
        `SELECT ${publicFields} FROM monsters ${availabilityClause} ORDER BY id`
    );

    return rows.map(normalizeMonster);
};

// GET /monsters/:id
export const findMonsterById = async (monsterId, { includeUnavailable = false } = {}) => {

    const availabilityClause = includeUnavailable ? "" : "AND is_available = TRUE";

    const [rows] = await db.query(
        `SELECT ${publicFields} FROM monsters WHERE id = ? ${availabilityClause}`,
        [monsterId]
    );

    return rows[0] ? normalizeMonster(rows[0]) : null;
};

// GET /dungeons/:id/monsters
export const findMonstersByIds = async (monsterIds) => {

    if (monsterIds.length === 0) {
        return [];
    }

    const placeholders = monsterIds.map(() => "?").join(", ");

    const [rows] = await db.query(
        `SELECT id, is_available FROM monsters WHERE id IN (${placeholders})`,
        monsterIds
    );

    return rows.map((monster) => ({
        ...monster,
        id: Number(monster.id),
        is_available: Number(monster.is_available) === 1
    }));
};

// GET /monsters/:id/loots
export const findMonsterLoots = async (monsterId) => {

    const [rows] = await db.query(
        `SELECT monsters.id AS monster_id, monsters.slug AS monster_slug,
                monsters.name AS monster_name, items.id, items.slug, items.name,
                items.description, items.image_url,
                monster_loots.drop_chance, monster_loots.quantity_min, monster_loots.quantity_max
         FROM monster_loots
         INNER JOIN items ON items.id = monster_loots.loot_id
         INNER JOIN monsters ON monsters.id = monster_loots.monster_id
         WHERE monster_loots.monster_id = ?
         ORDER BY items.name, items.id`,
        [monsterId]
    );

    return rows;
};

// GET /monsters/admin/:id/loots
export const findAdminMonsterLoots = async (monsterId) => {

    const [rows] = await db.query(
        `SELECT monsters.id AS monster_id, monsters.slug AS monster_slug,
                monsters.name AS monster_name, items.id, items.slug, items.name,
                items.description, items.image_url,
                monster_loots.drop_chance, monster_loots.quantity_min, monster_loots.quantity_max
         FROM monster_loots
         INNER JOIN items ON items.id = monster_loots.loot_id
         INNER JOIN monsters ON monsters.id = monster_loots.monster_id
         WHERE monster_loots.monster_id = ?
         ORDER BY items.name, items.id`,
        [monsterId]
    );

    return rows;
};

// GET /monsters/:id
export const hasMonsterLoots = async (monsterId) => {

    const [rows] = await db.query(
        "SELECT 1 FROM monster_loots WHERE monster_id = ? LIMIT 1",
        [monsterId]
    );

    return rows.length > 0;
};

// GET /monsters/:id/loots
export const findExistingMonsterLootIds = async (monsterId, lootIds) => {

    if (lootIds.length === 0) {
        return [];
    }

    const placeholders = lootIds.map(() => "?").join(", ");

    const [rows] = await db.query(
        `SELECT loot_id FROM monster_loots WHERE monster_id = ? AND loot_id IN (${placeholders})`,
        [monsterId, ...lootIds]
    );

    return rows.map(({ loot_id }) => Number(loot_id));
};

// POST /monsters/:id/loots
export const addMonsterLoots = async (monsterId, loots) => {

    const connection = await db.getConnection();

    let transactionStarted = false;

    try {

        await connection.beginTransaction();

        transactionStarted = true;

        const [monsterRows] = await connection.query(
            "SELECT id FROM monsters WHERE id = ? FOR UPDATE",
            [monsterId]
        );

        if (monsterRows.length === 0) {
            const error = new Error("Monstre introuvable");
            error.code = "ER_NO_REFERENCED_ROW_2";
            throw error;
        }

        const associations = loots.map((loot) => [
            monsterId,
            loot.loot_id,
            loot.drop_chance,
            loot.quantity_min,
            loot.quantity_max
        ]);

        await connection.query(
            `INSERT INTO monster_loots
                (monster_id, loot_id, drop_chance, quantity_min, quantity_max)
             VALUES ?`,
            [associations]
        );

        await connection.commit();

        transactionStarted = false;

        return associations.map(([associationMonsterId, lootId, dropChance, quantityMin, quantityMax]) => ({
            monster_id: associationMonsterId,
            loot_id: lootId,
            drop_chance: dropChance,
            quantity_min: quantityMin,
            quantity_max: quantityMax
        }));

    } catch (error) {

        if (transactionStarted) {
            await connection.rollback();
        }

        throw error;

    } finally {
        connection.release();
    };
};

// PATCH /monsters/:id/loots/:lootId
export const updateMonsterLoot = async (monsterId, lootId, lootData) => {

    const [result] = await db.query(
        `UPDATE monster_loots
         SET drop_chance = ?, quantity_min = ?, quantity_max = ?
         WHERE monster_id = ? AND loot_id = ?`,
        [
            lootData.drop_chance,
            lootData.quantity_min,
            lootData.quantity_max,
            monsterId,
            lootId
        ]
    );

    return result.affectedRows > 0;
};

// DELETE /monsters/:id/loots/:lootId
export const deleteMonsterLoot = async (monsterId, lootId) => {

    const connection = await db.getConnection();

    let transactionStarted = false;

    try {

        await connection.beginTransaction();

        transactionStarted = true;

        const [monsterRows] = await connection.query(
            "SELECT id, is_available FROM monsters WHERE id = ? FOR UPDATE",
            [monsterId]
        );

        if (monsterRows.length === 0) {
            await connection.rollback();
            transactionStarted = false;
            return false;
        }

        const [deleteResult] = await connection.query(
            "DELETE FROM monster_loots WHERE monster_id = ? AND loot_id = ?",
            [monsterId, lootId]
        );

        if (deleteResult.affectedRows === 0) {
            await connection.rollback();
            transactionStarted = false;
            return false;
        }

        const [remainingRows] = await connection.query(
            "SELECT 1 FROM monster_loots WHERE monster_id = ? LIMIT 1",
            [monsterId]
        );

        const monsterDeactivated = remainingRows.length === 0 && Number(monsterRows[0].is_available) === 1;

        let deactivatedDungeons = 0;

        if (remainingRows.length === 0) {

            const [dungeonRows] = await connection.query(
                "SELECT dungeon_id FROM dungeon_monsters WHERE monster_id = ?",
                [monsterId]
            );
            
            const dungeonIds = dungeonRows.map(({ dungeon_id }) => dungeon_id);

            await connection.query(
                "UPDATE monsters SET is_available = FALSE, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
                [monsterId]
            );

            deactivatedDungeons = await deactivateDungeonsWithoutAvailableMonsters(connection, dungeonIds);
        }

        await connection.commit();

        transactionStarted = false;

        return { monsterDeactivated, deactivatedDungeons };

    } catch (error) {

        if (transactionStarted) {
            await connection.rollback();
        }

        throw error;

    } finally {
        connection.release();
    };
};

// POST /monsters
export const createMonster = async (monsterData) => {

    const { slug, name, description, image_url, health, max_health, attack, defense, experience_reward } = monsterData;

    const [result] = await db.query(
        `INSERT INTO monsters
            (slug, name, description, image_url, health, max_health, attack, defense, experience_reward, is_available)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, FALSE)`,
        [slug, name, description, image_url ?? null, health, max_health, attack, defense, experience_reward ?? 0]
    );

    return result;
};

// PATCH /monsters/:id
export const updateMonster = async (monsterId, monsterData) => {

    const allowedFields = ["slug", "name", "description", "image_url", "health", "max_health", "attack", "defense", "experience_reward", "is_available"];

    const updates = Object.entries(monsterData).filter(([field]) => allowedFields.includes(field));

    if (updates.length === 0) {
        return { result: null, deactivatedDungeons: 0 };
    }

    const assignments = updates.map(([field]) => `${field} = ?`);
    assignments.push("updated_at = CURRENT_TIMESTAMP");

    const values = updates.map(([, value]) => value);
    values.push(monsterId);

    const connection = await db.getConnection();

    let transactionStarted = false;

    try {

        await connection.beginTransaction();

        transactionStarted = true;

        let dungeonIds = [];

        const [monsterRows] = await connection.query(
            "SELECT id FROM monsters WHERE id = ? FOR UPDATE",
            [monsterId]
        );

        if (monsterRows.length === 0) {
            const error = new Error("Monstre introuvable");
            error.code = "ER_NO_REFERENCED_ROW_2";
            throw error;
        }

        if (monsterData.is_available === true) {

            const [lootRows] = await connection.query(
                "SELECT 1 FROM monster_loots WHERE monster_id = ? LIMIT 1",
                [monsterId]
            );

            if (lootRows.length === 0) {
                const error = new Error("Un monstre doit avoir au moins un butin pour être disponible.");
                error.code = "MONSTER_WITHOUT_LOOTS";
                throw error;
            }
        }

        if (monsterData.is_available === false) {

            const [dungeonRows] = await connection.query(
                "SELECT dungeon_id FROM dungeon_monsters WHERE monster_id = ?",
                [monsterId]
            );

            dungeonIds = dungeonRows.map(({ dungeon_id }) => dungeon_id);
        }

        const [result] = await connection.query(
            `UPDATE monsters SET ${assignments.join(", ")} WHERE id = ?`,
            values
        );

        const deactivatedDungeons = monsterData.is_available === false
            ? await deactivateDungeonsWithoutAvailableMonsters(connection, dungeonIds)
            : 0;

        await connection.commit();

        transactionStarted = false;

        return { result, deactivatedDungeons };

    } catch (error) {

        if (transactionStarted) {
            await connection.rollback();
        }

        throw error;

    } finally {
        connection.release();
    };
};

// DELETE /monsters/:id
export const deleteMonster = async (monsterId) => {

    const connection = await db.getConnection();

    let transactionStarted = false;

    try {

        await connection.beginTransaction();

        transactionStarted = true;

        const [monsterRows] = await connection.query(
            "SELECT id FROM monsters WHERE id = ? FOR UPDATE",
            [monsterId]
        );

        if (monsterRows.length === 0) {
            await connection.rollback();
            transactionStarted = false;
            return { deleted: false, deactivatedDungeons: 0 };
        }

        const [associationRows] = await connection.query(
            "SELECT dungeon_id FROM dungeon_monsters WHERE monster_id = ? ORDER BY dungeon_id",
            [monsterId]
        );

        const dungeonIds = [...new Set(associationRows.map(({ dungeon_id }) => dungeon_id))];

        if (dungeonIds.length > 0) {

            const placeholders = dungeonIds.map(() => "?").join(", ");

            await connection.query(
                `SELECT id FROM dungeons WHERE id IN (${placeholders}) ORDER BY id FOR UPDATE`,
                dungeonIds
            );
        }

        const [result] = await connection.query(
            "DELETE FROM monsters WHERE id = ?",
            [monsterId]
        );

        if (result.affectedRows === 0) {
            
            await connection.rollback();

            transactionStarted = false;

            return { deleted: false, deactivatedDungeons: 0 };
        }

        let deactivatedDungeons = 0;

        if (dungeonIds.length > 0) {

            for (const dungeonId of dungeonIds) {

                const [positionRows] = await connection.query(
                    `SELECT position
                     FROM dungeon_monsters
                     WHERE dungeon_id = ?
                     ORDER BY position
                     FOR UPDATE`,
                    [dungeonId]
                );

                for (let index = 0; index < positionRows.length; index += 1) {

                    const position = Number(positionRows[index].position);

                    const compactedPosition = index + 1;

                    if (position !== compactedPosition) {
                        await connection.query(
                            `UPDATE dungeon_monsters
                             SET position = ?
                             WHERE dungeon_id = ? AND position = ?`,
                            [compactedPosition, dungeonId, position]
                        );
                    }
                }
            }

            deactivatedDungeons = await deactivateDungeonsWithoutAvailableMonsters(connection, dungeonIds);
        }

        await connection.commit();

        transactionStarted = false;

        return { deleted: true, deactivatedDungeons };

    } catch (error) {

        if (transactionStarted) {
            await connection.rollback();
        }

        throw error;

    } finally {
        connection.release();
    };
};
