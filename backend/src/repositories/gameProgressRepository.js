import db from "../config/db.js";
import { getBaseHealthForClass } from "../utils/characterStats.js";

export const findByUserId = async (userId) => {
    const [rows] = await db.query(
        "SELECT user_id, level, experience, gold, intro_seen, max_health, attack, defense FROM user_game_progress WHERE user_id = ?",
        [userId]
    );

    if (!rows[0]) return null;

    const [inventory] = await db.query(
        `SELECT loots.id, loots.name, user_inventory.quantity
         FROM user_inventory
         INNER JOIN loots ON loots.id = user_inventory.loot_id
         WHERE user_inventory.user_id = ?
         ORDER BY loots.name`,
        [userId]
    );

    return { ...rows[0], inventory };
};

export const createForUser = async (userId, className, executor = db) => {
    await executor.query(
        "INSERT INTO user_game_progress (user_id, max_health) VALUES (?, ?)",
        [userId, getBaseHealthForClass(className)]
    );
};

export const markIntroductionSeen = async (userId) => {
    const [result] = await db.query(
        "UPDATE user_game_progress SET intro_seen = TRUE WHERE user_id = ?",
        [userId]
    );
    return result.affectedRows > 0;
};
