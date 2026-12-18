// Importation de la configuration du pool de connexions à la base de données.
import db from "../../config/db.js";

const userDungeonStatsFields = `
    user_id,
    dungeon_id,
    victory_count,
    defeat_count,
    explored,
    last_entered_at,
    total_runs_count
`;

// GET ALL /me/user-dungeons
export const findUserDungeonStats = async (userId) => {

    const [rows] = await db.query(
        `SELECT ${userDungeonStatsFields}
         FROM user_dungeons
         WHERE user_id = ?`,
        [userId]
    );

    return rows;
};

// GET by dungeonId /me/user-dungeons/:dungeonId
export const findUserDungeonStatsByDungeonId = async (userId, dungeonId) => {

    const [rows] = await db.query(
        `SELECT ${userDungeonStatsFields}
         FROM user_dungeons
         WHERE user_id = ? AND dungeon_id = ?`,
        [userId, dungeonId]
    );

    return rows[0] ?? null;
};

