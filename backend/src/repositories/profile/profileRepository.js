// Importation de la configuration du pool de connexions à la base de données.
import db from "../../config/db.js";

// Importation du repository lié à un utilisateur.
import * as userRepository from "../users/userRepository.js";

// Importation de la fonction utilitaire des statistiques d'un utilisateur.
import { getBaseHealthForClass } from "../../utils/characterStats.js";

// Appelle les fonctions du userRepository
export const findById = userRepository.findById;

export const findByEmailExceptId = userRepository.findByEmailExceptId;

export const updatePassword = userRepository.updatePassword;

export const updateById = async (userId, updates) => userRepository.updateById(userId, updates);

export const deleteById = async (userId) => userRepository.deleteById(userId);

// GET /me/password
export const findByIdWithPassword = async (userId) => {

    const [rows] = await db.query("SELECT id, password FROM users WHERE id = ?", [userId]);

    return rows[0] || null;
};

// PATCH /me/update
export const updateByIdWithClassChange = async (userId, updates) => {

    const connection = await db.getConnection();

    try {

        await connection.beginTransaction();

        const [rows] = await connection.query(
            `SELECT users.class, user_game_progress.max_health
             FROM users
             INNER JOIN user_game_progress ON user_game_progress.user_id = users.id
             WHERE users.id = ?
             FOR UPDATE`,
            [userId]
        );

        if (!rows[0]) {
            throw new Error("La progression du compte est introuvable pendant le changement de classe.");
        }

        const previousBaseHealth = getBaseHealthForClass(rows[0].class);
        const nextBaseHealth = getBaseHealthForClass(updates.class);
        const maxHealth = Math.max(0, Number(rows[0].max_health) + nextBaseHealth - previousBaseHealth);
        const entries = Object.entries(updates);
        const assignments = entries.map(([field]) => `${field} = ?`);
        const values = entries.map(([, value]) => value);
        values.push(userId);

        const [result] = await connection.query(`UPDATE users SET ${assignments.join(", ")} WHERE id = ?`,values);

        await connection.query("UPDATE user_game_progress SET max_health = ? WHERE user_id = ?", [maxHealth, userId]);

        await connection.commit();

        return result.affectedRows > 0;

    } catch (error) {

        try {

            await connection.rollback();

        } catch (rollbackError) {
            console.error("Échec de l’annulation du changement de classe et de ses PV :", rollbackError);
        };

        throw error;

    } finally {
        connection.release();
    };
};
