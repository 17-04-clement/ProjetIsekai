import db from "../config/db.js";

export const findByUserId = async (userId) => {
    const [rows] = await db.query(
        "SELECT user_id, level, experience, gold, inventory, intro_seen FROM user_game_progress WHERE user_id = ?",
        [userId]
    );
    return rows[0] || null;
};

export const createForUser = async (userId, executor = db) => {
    await executor.query(
        "INSERT INTO user_game_progress (user_id) VALUES (?)",
        [userId]
    );
};

export const markIntroductionSeen = async (userId) => {
    const [result] = await db.query(
        "UPDATE user_game_progress SET intro_seen = TRUE WHERE user_id = ?",
        [userId]
    );
    return result.affectedRows > 0;
};
