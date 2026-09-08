import db from "../config/db.js";

const publicFields = "id, lastname, firstname, email, age, story, sex, weapon, class, role, created_at, updated_at";

export const findAll = async () => {
    const [rows] = await db.query(`SELECT ${publicFields} FROM users`);
    return rows;
};

export const findById = async (userId) => {
    const [rows] = await db.query(`SELECT ${publicFields} FROM users WHERE id = ?`, [userId]);
    return rows[0] || null;
};

export const findByEmailWithPassword = async (email) => {
    const [rows] = await db.query("SELECT id, email, password, role FROM users WHERE email = ?", [email]);
    return rows[0] || null;
};

export const findByEmail = async (email) => {
    const [rows] = await db.query("SELECT id FROM users WHERE email = ?", [email]);
    return rows[0] || null;
};

export const findByEmailExceptId = async (email, userId) => {
    const [rows] = await db.query("SELECT id FROM users WHERE email = ? AND id <> ?", [email, userId]);
    return rows[0] || null;
};

export const updatePassword = async (userId, password) => {
    await db.query("UPDATE users SET password = ? WHERE id = ?", [password, userId]);
};

export const create = async (userData) => {
    const [result] = await db.query(
        `INSERT INTO users (lastname, firstname, email, password, age, story, sex, weapon, class)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [userData.lastname, userData.firstname, userData.email, userData.password,
            userData.age, userData.story, userData.sex, userData.weapon, userData.class_user]
    );
    return result.insertId;
};

export const updateById = async (userId, updates) => {
    const entries = Object.entries(updates);
    if (entries.length === 0) return false;

    const fields = entries.map(([field]) => `${field} = ?`).join(", ");
    const values = entries.map(([, value]) => value);
    values.push(userId);

    const [result] = await db.query(`UPDATE users SET ${fields} WHERE id = ?`, values);
    return result.affectedRows > 0;
};

export const deleteById = async (userId) => {
    const [result] = await db.query("DELETE FROM users WHERE id = ?", [userId]);
    return result.affectedRows > 0;
};
