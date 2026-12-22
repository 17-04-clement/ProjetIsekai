// Importation de la configuration du pool de connexions à la base de données.
import db from "../../config/db.js";

// Importation du repository lié à la gestion du jeu.
import * as gameProgressRepository from "../game/gameProgressRepository.js";

// Constante des champs d'un utilisateur.
const publicFields = "id, lastname, firstname, email, age, story, gender, weapon, class, role, created_at, updated_at";

// GET ALL /users
export const findAll = async () => {
    const [rows] = await db.query(`SELECT ${publicFields} FROM users`);
    return rows;
};

// GET /users/:id
export const findById = async (userId) => {
    const [rows] = await db.query(`SELECT ${publicFields} FROM users WHERE id = ?`, [userId]);
    return rows[0] || null;
};

export const findByEmailWithPassword = async (email) => {
    const [rows] = await db.query("SELECT id, email, password, role FROM users WHERE email = ?", [email]);
    return rows[0] || null;
};

export const findByEmail = async (email) => {
    const [rows] = await db.query("SELECT id, email FROM users WHERE email = ?", [email]);
    return rows[0] || null;
};

export const findByEmailExceptId = async (email, userId) => {
    const [rows] = await db.query("SELECT id FROM users WHERE email = ? AND id <> ?", [email, userId]);
    return rows[0] || null;
};

// POST /users
export const create = async (userData) => {

    const connection = await db.getConnection();

    try {

        await connection.beginTransaction();

        const [result] = await connection.query(
            `INSERT INTO users (lastname, firstname, email, password, age, story, gender, weapon, class)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [userData.lastname, userData.firstname, userData.email, userData.password, userData.age, userData.story, userData.gender, userData.weapon, userData.class_user]
        );

        await gameProgressRepository.createForUser(result.insertId, userData.class_user, connection);

        await connection.commit();

        return result.insertId;

    } catch (error) {

        try {

            await connection.rollback();
    
        } catch (rollbackError) {

            console.error("Échec de l’annulation de la création du compte et de sa progression :", rollbackError);
        };

        throw error;

    } finally {
        connection.release();
    };
};

// PATCH /users/update-role/:id
export const updateRoleById = async (userId, role) => {

    const [result] = await db.query("UPDATE users SET role = ? WHERE id = ?", [role, userId]);

    return result.affectedRows > 0;
}

//DELETE /users/:id
export const deleteById = async (userId) => {

    const [result] = await db.query("DELETE FROM users WHERE id = ?", [userId]);

    return result.affectedRows > 0;
};
