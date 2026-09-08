import db from "../config/db.js";
import * as userRepository from "./userRepository.js";

export const findById = userRepository.findById;
export const findByEmailExceptId = userRepository.findByEmailExceptId;

export const findByIdWithPassword = async (userId) => {
    const [rows] = await db.query("SELECT id, password FROM users WHERE id = ?", [userId]);
    return rows[0] || null;
};

export const updatePassword = userRepository.updatePassword;

export const updateById = async (userId, updates) => userRepository.updateById(userId, updates);

export const deleteById = async (userId) => userRepository.deleteById(userId);
