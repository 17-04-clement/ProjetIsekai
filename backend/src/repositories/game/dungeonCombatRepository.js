// Importation de la configuration du pool de connexions à la base de données.
import db from "../../config/db.js";

// Constante des champs d'un combat en cours.
const progressFields = "user_id, level, experience, experiences_next_level, gold, intro_seen, health, max_health, attack, defense";

// Convertit une propriété au format JSON pour uniformiser les données du combat.
const parseJson = (value) => typeof value === "string" ? JSON.parse(value) : value;

// Convertit les différentes propriétés au format JSON pour uniformiser les données du combat.
const normalizeRun = (run) => ({
    ...run,
    monsters: parseJson(run.monsters),
    combat_history: parseJson(run.combat_history),
    loots_obtained: parseJson(run.loots_obtained),
    potion_used: Boolean(Number(run.potion_used)),
    skill_used: Boolean(Number(run.skill_used))
});

// Fonction utilitaire permettant d'exécuter une opération dans une transaction SQL
export const withTransaction = async (callback) => {

    const connection = await db.getConnection();
    let transactionStarted = false;

    try {

        await connection.beginTransaction();

        transactionStarted = true;

        const result = await callback(connection);

        await connection.commit();

        transactionStarted = false;

        return result;

    } catch (error) {

        if (transactionStarted) {
            await connection.rollback();
        }

        throw error;

    } finally {
        connection.release();
    };
};

// GET /dungeon
export const findProgress = async (connection, userId, { forUpdate = false } = {}) => {

    const lockClause = forUpdate ? " FOR UPDATE" : "";

    const [rows] = await connection.query(
        `SELECT ${progressFields} FROM user_game_progress WHERE user_id = ?${lockClause}`,
        [userId]
    );

    return rows[0] || null;
};

// POST /me/user_dungeons/:dungeonId
export const ensureUserDungeonStats = async (connection, userId, dungeonId) => {

    await connection.query(
        `INSERT INTO user_dungeons
            (user_id, dungeon_id, explored, last_entered_at)
         VALUES (?, ?, FALSE, CURRENT_TIMESTAMP)
         ON DUPLICATE KEY UPDATE last_entered_at = CURRENT_TIMESTAMP`,
        [userId, dungeonId]
    );
};

// POST /me/user_dungeons/:dungeonId/result
export const recordUserDungeonResult = async (connection, userId, dungeonId, result) => {

    const countColumn = result === "victory" ? "victory_count" : "defeat_count";

    await connection.query(
        `INSERT INTO user_dungeons
            (user_id, dungeon_id, ${countColumn}, explored, last_entered_at)
         VALUES (?, ?, 1, TRUE, CURRENT_TIMESTAMP)
         ON DUPLICATE KEY UPDATE
            ${countColumn} = ${countColumn} + 1,
            explored = TRUE`,
        [userId, dungeonId]
    );
};

// GET /users by class
export const findUserClass = async (connection, userId) => {

    const [rows] = await connection.query(
        "SELECT class FROM users WHERE id = ?",
        [userId]
    );

    return rows[0]?.class ?? null;
};

// GET user run active (récupère la partie commencé)
export const findActiveRun = async (connection, userId, { forUpdate = false } = {}) => {

    const lockClause = forUpdate ? " FOR UPDATE" : "";

    const [rows] = await connection.query(
        `SELECT user_id, dungeon_id, monsters, gold_min, gold_max, monster_index,
                monster_health, player_health, monster_defense, player_defense,
                turn, combat_history, loots_obtained, potion_used, skill_used
         FROM user_dungeon_combat WHERE user_id = ?${lockClause}`,
        [userId]
    );

    return rows[0] ? normalizeRun(rows[0]) : null;
};

// GET /game-progress/dungeons/:id/combat
export const findDungeon = async (connection, dungeonId) => {

    const [rows] = await connection.query(
        `SELECT id, required_level, gold_min, gold_max
         FROM dungeons
         WHERE id = ? AND is_active = TRUE
           AND EXISTS (
               SELECT 1
               FROM dungeon_monsters
               INNER JOIN monsters ON monsters.id = dungeon_monsters.monster_id
               WHERE dungeon_monsters.dungeon_id = dungeons.id
                 AND monsters.is_available = TRUE
           )`,
        [dungeonId]
    );

    return rows[0] || null;
};

// GET /game-progress/dungeons/:id/combat/actions
export const findDungeonMonsters = async (connection, dungeonId) => {

    const [rows] = await connection.query(
        `SELECT monsters.id, monsters.name, monsters.image_url, monsters.max_health,
                monsters.attack, monsters.defense, monsters.experience_reward
         FROM dungeon_monsters
         INNER JOIN monsters ON monsters.id = dungeon_monsters.monster_id
         WHERE dungeon_monsters.dungeon_id = ? AND monsters.is_available = TRUE
         ORDER BY dungeon_monsters.position`,
        [dungeonId]
    );

    return rows.map((monster) => ({
        id: Number(monster.id),
        name: monster.name,
        image_url: monster.image_url,
        max_health: Number(monster.max_health),
        attack: Number(monster.attack),
        defense: Number(monster.defense),
        experience_reward: Number(monster.experience_reward)
    }));
};

// GET /game-progress/dungeons/:id/combat/actions
export const createActiveRun = async (connection, userId, dungeonId, run) => {

    await connection.query(
        `INSERT INTO user_dungeon_combat
            (user_id, dungeon_id, monsters, gold_min, gold_max, monster_health,
             player_health, combat_history, loots_obtained, potion_used, skill_used)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            userId,
            dungeonId,
            JSON.stringify(run.monsters),
            run.gold_min,
            run.gold_max,
            run.monster_health,
            run.player_health,
            JSON.stringify(run.combat_history),
            JSON.stringify(run.loots_obtained),
            run.potion_used,
            run.skill_used
        ]
    );
};

// GET /game-progress/dungeons/:id/combat/actions
export const updateActiveRun = async (connection, userId, run) => {

    await connection.query(
        `UPDATE user_dungeon_combat
         SET monster_index = ?, monster_health = ?, player_health = ?,
             monster_defense = ?, player_defense = ?, turn = ?,
             combat_history = ?, loots_obtained = ?, potion_used = ?, skill_used = ?,
             updated_at = CURRENT_TIMESTAMP
         WHERE user_id = ?`,
        [
            run.monster_index,
            run.monster_health,
            run.player_health,
            run.monster_defense,
            run.player_defense,
            run.turn,
            JSON.stringify(run.combat_history),
            JSON.stringify(run.loots_obtained),
            run.potion_used,
            run.skill_used,
            userId
        ]
    );
};

// DELETE /game-progress/dungeons/:id/combat/actions
export const deleteActiveRun = async (connection, userId) => {

    await connection.query(
        "DELETE FROM user_dungeon_combat WHERE user_id = ?",
        [userId]
    );
};

// GET Récupère les butins des monstres.
export const findMonsterLoots = async (connection, monsterId) => {

    const [rows] = await connection.query(
        `SELECT items.id, items.slug, items.name, items.image_url,
                monster_loots.drop_chance, monster_loots.quantity_min,
                monster_loots.quantity_max
         FROM monster_loots
         INNER JOIN items ON items.id = monster_loots.loot_id
         WHERE monster_loots.monster_id = ?
         ORDER BY items.name, items.id`,
        [monsterId]
    );

    return rows;
};

// POST Insère un nouvelle objet du jeu dans l'inventaire du joueur.
export const addItemsToInventory = async (connection, userId, loots) => {

    for (const loot of loots) {
        await connection.query(
            `INSERT INTO user_inventory (user_id, item_id, quantity)
             VALUES (?, ?, ?)
             ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)`,
            [userId, loot.loot_id, loot.quantity]
        );
    }
};

// PATCH Met à jour la progression du jeu du joueur.
export const updateProgress = async (connection, userId, progress) => {

    await connection.query(
        `UPDATE user_game_progress
         SET experience = ?, level = ?, experiences_next_level = ?,
             attack = ?, defense = ?, health = ?, max_health = ?, gold = ?
         WHERE user_id = ?`,
        [
            progress.experience,
            progress.level,
            progress.experiences_next_level,
            progress.attack,
            progress.defense,
            progress.health,
            progress.max_health,
            progress.gold,
            userId
        ]
    );
};
