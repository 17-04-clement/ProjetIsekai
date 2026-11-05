import db from "../config/db.js";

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
    const [result] = await db.query(
        "DELETE FROM loots WHERE id = ?",
        [lootId]
    );

    return result.affectedRows > 0;
};
