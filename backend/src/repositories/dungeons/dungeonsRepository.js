// Importation de la configuration du pool de connexions à la base de données.
import db from "../../config/db.js";

// Constante des champs d'un donjon.
const publicFields = "id, name, required_level, gold_min, gold_max, description, image_url, is_active, created_at, updated_at";

const normalizeDungeon = (dungeon) => ({...dungeon, is_active: Number(dungeon.is_active) === 1});

// GET /dungeons
export const findAllDungeons = async ({ includeInactive = false } = {}) => {

    const whereClause = includeInactive
        ? ""
        : `WHERE is_active = TRUE
           AND EXISTS (
               SELECT 1
               FROM dungeon_monsters
               INNER JOIN monsters ON monsters.id = dungeon_monsters.monster_id
               WHERE dungeon_monsters.dungeon_id = dungeons.id
                 AND monsters.is_available = TRUE
           )`;

    const [rows] = await db.query(
        `SELECT ${publicFields} FROM dungeons ${whereClause} ORDER BY required_level, name`
    );

    return rows.map(normalizeDungeon);
};

// GET /dungeons/:id
export const findDungeonById = async (dungeonId, { includeInactive = false } = {}) => {
    const activeClause = includeInactive
        ? ""
        : `AND is_active = TRUE
           AND EXISTS (
               SELECT 1
               FROM dungeon_monsters
               INNER JOIN monsters ON monsters.id = dungeon_monsters.monster_id
               WHERE dungeon_monsters.dungeon_id = dungeons.id
                 AND monsters.is_available = TRUE
           )`;

    const [rows] = await db.query(
        `SELECT ${publicFields} FROM dungeons WHERE id = ? ${activeClause}`,
        [dungeonId]
    );

    return rows[0] ? normalizeDungeon(rows[0]) : null;
};

// GET /dungeons/:id/monsters
export const findDungeonMonsters = async (dungeonId, { includeInactive = false } = {}) => {
    const activeClause = includeInactive ? "" : "AND dungeons.is_active = TRUE";
    const availableClause = includeInactive ? "" : "AND monsters.is_available = TRUE";

    const [rows] = await db.query(
        `SELECT dungeons.id AS dungeon_id, dungeons.name AS dungeon_name,
                monsters.id, monsters.slug, monsters.name, monsters.description,
                monsters.image_url, monsters.health, monsters.max_health, monsters.attack,
                monsters.defense, monsters.experience_reward, monsters.is_available,
                dungeon_monsters.position
         FROM dungeon_monsters
         INNER JOIN monsters ON monsters.id = dungeon_monsters.monster_id
         INNER JOIN dungeons ON dungeons.id = dungeon_monsters.dungeon_id
         WHERE dungeon_monsters.dungeon_id = ? ${activeClause} ${availableClause}
         ORDER BY dungeon_monsters.position`,
        [dungeonId]
    );

    return rows;
};

export const hasDungeonMonsters = async (dungeonId) => {
    const [rows] = await db.query(
        `SELECT 1
         FROM dungeon_monsters
         INNER JOIN monsters ON monsters.id = dungeon_monsters.monster_id
         WHERE dungeon_monsters.dungeon_id = ? AND monsters.is_available = TRUE
         LIMIT 1`,
        [dungeonId]
    );

    return rows.length > 0;
};

// POST /dungeons
export const addDungeonMonsters = async (dungeonId, monsterIds) => {
    const connection = await db.getConnection();

    let transactionStarted = false;

    try {

        await connection.beginTransaction();

        transactionStarted = true;

        const monsterPlaceholders = monsterIds.map(() => "?").join(", ");

        const [monsterRows] = await connection.query(
            `SELECT id, is_available
             FROM monsters
             WHERE id IN (${monsterPlaceholders})
             ORDER BY id
             FOR UPDATE`,
            monsterIds
        );

        if (monsterRows.length !== monsterIds.length) {
            const error = new Error("Un ou plusieurs monstres sont introuvables");
            error.code = "ER_NO_REFERENCED_ROW_2";
            throw error;
        }

        if (monsterRows.some((monster) => Number(monster.is_available) !== 1)) {
            const error = new Error("Seuls les monstres disponibles peuvent être associés à un donjon.");
            error.code = "MONSTER_UNAVAILABLE";
            throw error;
        }

        const [dungeonRows] = await connection.query(
            "SELECT id FROM dungeons WHERE id = ? FOR UPDATE",
            [dungeonId]
        );

        if (dungeonRows.length === 0) {
            const error = new Error("Donjon introuvable");
            error.code = "ER_NO_REFERENCED_ROW_2";
            throw error;
        }

        const [positionRows] = await connection.query(
            "SELECT COALESCE(MAX(position), 0) + 1 AS next_position FROM dungeon_monsters WHERE dungeon_id = ?",
            [dungeonId]
        );

        const firstPosition = Number(positionRows[0].next_position);
        const associations = monsterIds.map((monsterId, index) => [
            dungeonId,
            monsterId,
            firstPosition + index
        ]);

        await connection.query(
            "INSERT INTO dungeon_monsters (dungeon_id, monster_id, position) VALUES ?",
            [associations]
        );

        await connection.commit();

        transactionStarted = false;

        return associations.map(([associationDungeonId, monsterId, position]) => ({
            dungeon_id: associationDungeonId,
            monster_id: monsterId,
            position
        }));

    } catch (error) {

        if (transactionStarted) {
            await connection.rollback();
        }

        throw error;

    } finally {
        connection.release();
    }
};

// DELETE /dungeons/:id/monsters/:position
export const deleteDungeonMonster = async (dungeonId, position) => {

    const connection = await db.getConnection();

    let transactionStarted = false;

    try {

        await connection.beginTransaction();

        transactionStarted = true;

        const [dungeonRows] = await connection.query(
            "SELECT id FROM dungeons WHERE id = ? FOR UPDATE",
            [dungeonId]
        );

        if (dungeonRows.length === 0) {
            await connection.rollback();
            transactionStarted = false;
            return null;
        }

        const [deleteResult] = await connection.query(
            "DELETE FROM dungeon_monsters WHERE dungeon_id = ? AND position = ?",
            [dungeonId, position]
        );

        if (deleteResult.affectedRows === 0) {
            await connection.rollback();
            transactionStarted = false;
            return null;
        }

        const [remainingRows] = await connection.query(
            "SELECT position FROM dungeon_monsters WHERE dungeon_id = ? AND position > ? ORDER BY position",
            [dungeonId, position]
        );

        for (const row of remainingRows) {
            await connection.query(
                "UPDATE dungeon_monsters SET position = ? WHERE dungeon_id = ? AND position = ?",
                [Number(row.position) - 1, dungeonId, row.position]
            );
        }

        const [countRows] = await connection.query(
            `SELECT COUNT(*) AS monster_count
             FROM dungeon_monsters
             INNER JOIN monsters ON monsters.id = dungeon_monsters.monster_id
             WHERE dungeon_monsters.dungeon_id = ? AND monsters.is_available = TRUE`,
            [dungeonId]
        );

        const dungeonDeactivated = Number(countRows[0].monster_count) === 0;

        if (dungeonDeactivated) {
            await connection.query(
                "UPDATE dungeons SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
                [dungeonId]
            );
        }

        await connection.commit();

        transactionStarted = false;

        return { dungeonDeactivated };

    } catch (error) {

        if (transactionStarted) {
            await connection.rollback();
        }

        throw error;

    } finally {
        connection.release();
    }
};

// PATCH /dungeons/:id/monsters/:position
export const updateDungeonMonsterPosition = async (dungeonId, currentPosition, newPosition) => {

    const connection = await db.getConnection();

    let transactionStarted = false;

    try {

        await connection.beginTransaction();

        transactionStarted = true;

        const [dungeonRows] = await connection.query(
            "SELECT id FROM dungeons WHERE id = ? FOR UPDATE",
            [dungeonId]
        );

        if (dungeonRows.length === 0) {
            await connection.rollback();
            transactionStarted = false;
            return { notFound: true };
        }

        const [rows] = await connection.query(
            "SELECT position FROM dungeon_monsters WHERE dungeon_id = ? ORDER BY position FOR UPDATE",
            [dungeonId]
        );

        const positions = rows.map((row) => Number(row.position));
        const currentIndex = positions.indexOf(currentPosition);

        if (currentIndex === -1) {
            await connection.rollback();
            transactionStarted = false;
            return { notFound: true };
        }

        if (newPosition > positions.length) {
            await connection.rollback();
            transactionStarted = false;
            return { invalidPosition: true, maxPosition: positions.length };
        }

        if (currentPosition === newPosition) {
            await connection.commit();
            transactionStarted = false;
            return { unchanged: true };
        }

        const reorderedPositions = [...positions];

        reorderedPositions.splice(currentIndex, 1);
        reorderedPositions.splice(newPosition - 1, 0, currentPosition);

        const temporaryStart = positions[positions.length - 1] + 1;

        if (temporaryStart + positions.length - 1 > 4294967295) {
            throw new Error("Impossible de réordonner les monstres : la limite de positions est atteinte.");
        }

        const temporaryPositions = new Map();

        for (const [index, position] of reorderedPositions.entries()) {

            const temporaryPosition = temporaryStart + index;

            temporaryPositions.set(position, temporaryPosition);

            await connection.query(
                "UPDATE dungeon_monsters SET position = ? WHERE dungeon_id = ? AND position = ?",
                [temporaryPosition, dungeonId, position]
            );
        }

        for (const [index, position] of reorderedPositions.entries()) {
            await connection.query(
                "UPDATE dungeon_monsters SET position = ? WHERE dungeon_id = ? AND position = ?",
                [index + 1, dungeonId, temporaryPositions.get(position)]
            );
        }

        await connection.commit();

        transactionStarted = false;

        return { unchanged: false };

    } catch (error) {

        if (transactionStarted) {
            await connection.rollback();
        }

        throw error;

    } finally {
        connection.release();
    }
};

// POST /dungeons
export const createDungeon = async (dungeonData) => {
    const { id, name, required_level, gold_min, gold_max, description, image_url, is_active } = dungeonData;

    const [result] = await db.query(
        `INSERT INTO dungeons (id, name, required_level, gold_min, gold_max, description, image_url, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, name, required_level, gold_min, gold_max, description, image_url ?? null, is_active]
    );

    return result;
};

// PATCH /dungeons/:id
export const updateDungeon = async (dungeonId, dungeonData) => {
    const allowedFields = ["name", "required_level", "gold_min", "gold_max", "description", "image_url", "is_active"];

    const updates = Object.entries(dungeonData).filter(([field]) => allowedFields.includes(field));

    const assignments = updates.map(([field]) => `${field} = ?`);
    assignments.push("updated_at = CURRENT_TIMESTAMP");

    const values = updates.map(([, value]) => value);
    values.push(dungeonId);

    const [result] = await db.query(
        `UPDATE dungeons SET ${assignments.join(", ")} WHERE id = ?`,
        values
    );

    return result;
};

// DELETE /dungeons/:id
export const deleteDungeon = async (dungeonId) => {
    const [result] = await db.query(
        "DELETE FROM dungeons WHERE id = ?",
        [dungeonId]
    );

    return result.affectedRows > 0;
};
