import db from "../config/db.js";

const publicFields = "id, name, required_level, gold_min, gold_max, description, image_url, is_active, created_at, updated_at";

const normalizeDungeon = (dungeon) => ({
    ...dungeon,
    is_active: Number(dungeon.is_active) === 1
});

// GET /dungeons
export const findAllDungeons = async ({ includeInactive = false } = {}) => {
    const whereClause = includeInactive ? "" : "WHERE is_active = TRUE";

    const [rows] = await db.query(
        `SELECT ${publicFields} FROM dungeons ${whereClause} ORDER BY required_level, name`
    );

    return rows.map(normalizeDungeon);
};

// GET /dungeons/:id
export const findDungeonById = async (dungeonId, { includeInactive = false } = {}) => {
    const activeClause = includeInactive ? "" : "AND is_active = TRUE";

    const [rows] = await db.query(
        `SELECT ${publicFields} FROM dungeons WHERE id = ? ${activeClause}`,
        [dungeonId]
    );

    return rows[0] ? normalizeDungeon(rows[0]) : null;
};

// GET /dungeons/:id/monsters
export const findDungeonMonsters = async (dungeonId) => {
    const [rows] = await db.query(
        `SELECT monsters.id, monsters.slug, monsters.name, monsters.description,
                monsters.image_url, monsters.max_health, monsters.attack,
                monsters.defense, monsters.experience_reward, dungeon_monsters.position
         FROM dungeon_monsters
         INNER JOIN monsters ON monsters.id = dungeon_monsters.monster_id
         INNER JOIN dungeons ON dungeons.id = dungeon_monsters.dungeon_id
         WHERE dungeon_monsters.dungeon_id = ? AND dungeons.is_active = TRUE
         ORDER BY dungeon_monsters.position`,
        [dungeonId]
    );

    return rows;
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
