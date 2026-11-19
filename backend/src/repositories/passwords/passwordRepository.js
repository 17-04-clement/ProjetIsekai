// Importation de la configuration du pool de connexions à la base de données.
import db from "../../config/db.js";

// POST /forgot-password
export const createPasswordResetToken = async (userId, tokenHash, expiresAt) => {

    const [result] = await db.query(
        `INSERT INTO password_reset_tokens (user_id, token_hash, expires_at)
         VALUES (?, ?, ?)`,
        [userId, tokenHash, expiresAt]
    );

    return result.insertId;
};

// GET /password/reset-password
export const findValidToken = async (tokenHash) => {

    const [rows] = await db.query(
        `SELECT id, user_id, expires_at
         FROM password_reset_tokens
         WHERE token_hash = ?
         AND expires_at > NOW()`,
        [tokenHash]
    );

    return rows[0] || null;
};

// DELETE /password/reset-password
export const deleteById = async (tokenId) => {

    const [result] = await db.query(
        "DELETE FROM password_reset_tokens WHERE id = ?",
        [tokenId]
    );

    return result.affectedRows > 0;
};
