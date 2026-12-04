// Importation de la configuration du pool de connexions à la base de données.
import db from "../../config/db.js";

// Importation de la fonction, de désactivation d'un donjon, du repository lié à un donjon.
import { getBaseHealthForClass, getBaseAttackForClass, getBaseDefenseForClass } from "../../utils/characterStats.js";

// GET /game-progress
export const findByUserId = async (userId) => {

    const [rows] = await db.query(
        `SELECT user_game_progress.user_id, user_game_progress.level, user_game_progress.experience,
                user_game_progress.experiences_next_level, user_game_progress.gold, user_game_progress.intro_seen,
                user_game_progress.health, user_game_progress.max_health, user_game_progress.attack,
                user_game_progress.defense,
                (SELECT user_dungeon_combat.dungeon_id
                 FROM user_dungeon_combat
                 WHERE user_dungeon_combat.user_id = user_game_progress.user_id) AS active_dungeon_id
         FROM user_game_progress
         WHERE user_game_progress.user_id = ?`,
        [userId]
    );

    if (!rows[0]) return null;

    return rows[0];
};

// POST /users
export const createForUser = async (userId, className, executor = db) => {

    await executor.query(
        "INSERT INTO user_game_progress (user_id, health, max_health, attack, defense) VALUES (?, ?, ?, ?, ?)",
        [userId, getBaseHealthForClass(className), getBaseHealthForClass(className), getBaseAttackForClass(className), getBaseDefenseForClass(className)]
    );
};

// PATCH /game-progress/intro-seen
export const markIntroductionSeen = async (userId) => {

    const [result] = await db.query(
        "UPDATE user_game_progress SET intro_seen = TRUE WHERE user_id = ?",
        [userId]
    );

    return result.affectedRows > 0;
};
