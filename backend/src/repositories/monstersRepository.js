import db from "../config/db.js";

const publicFields = "id, slug, name, description, image_url, max_health, attack, defense, experience_reward, created_at, updated_at";

// GET /monsters
export const findAllMonsters = async () => {
    const [rows] = await db.query(
        `SELECT ${publicFields} FROM monsters ORDER BY id`
    );

    return rows;
};

// GET /monsters/:id
export const findMonsterById = async (monsterId) => {
    const [rows] = await db.query(
        `SELECT ${publicFields} FROM monsters WHERE id = ?`,
        [monsterId]
    );

    return rows[0] || null;
};

// GET /monsters/:id/loots
export const findMonsterLoots = async (monsterId) => {
    const [rows] = await db.query(
        `SELECT loots.id, loots.slug, loots.name, loots.description, loots.image_url,
                monster_loots.drop_chance, monster_loots.quantity_min, monster_loots.quantity_max
         FROM monster_loots
         INNER JOIN loots ON loots.id = monster_loots.loot_id
         WHERE monster_loots.monster_id = ?
         ORDER BY loots.name, loots.id`,
        [monsterId]
    );

    return rows;
};

// POST /monsters
export const createMonster = async (monsterData) => {
    const { slug, name, description, image_url, max_health, attack, defense, experience_reward } = monsterData;

    const [result] = await db.query(
        `INSERT INTO monsters (slug, name, description, image_url, max_health, attack, defense, experience_reward)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [slug, name, description, image_url ?? null, max_health, attack, defense, experience_reward ?? 0]
    );

    return result;
};

// PATCH /monsters/:id
export const updateMonster = async (monsterId, monsterData) => {
    const allowedFields = ["slug", "name", "description", "image_url", "max_health", "attack", "defense", "experience_reward"];

    const updates = Object.entries(monsterData).filter(([field]) => allowedFields.includes(field));

    if (updates.length === 0) {
        return null;
    }

    const assignments = updates.map(([field]) => `${field} = ?`);
    assignments.push("updated_at = CURRENT_TIMESTAMP");

    const values = updates.map(([, value]) => value);
    values.push(monsterId);

    const [result] = await db.query(
        `UPDATE monsters SET ${assignments.join(", ")} WHERE id = ?`,
        values
    );

    return result;
};

// DELETE /monsters/:id
export const deleteMonster = async (monsterId) => {
    const [result] = await db.query(
        "DELETE FROM monsters WHERE id = ?",
        [monsterId]
    );

    return result.affectedRows > 0;
};
