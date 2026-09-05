import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import * as userRepository from "../repositories/userRepository.js";
import { createHttpError } from "../utils/errors.js";

// GET /users
export const getAllUsers = async () => {
    return userRepository.findAll();
};

// GET /users/:id
export const getUserByID = async (UserId) => {
    const user = await userRepository.findById(UserId);
    if (!user) throw createHttpError(404, "Utilisateur introuvable");
    return user;
};

// POST /users
export const createUser = async (UserData) => {
    if (await userRepository.findByEmail(UserData.email)) {
        throw createHttpError(409, "Cette adresse email est déjà utilisée");
    }

    const password = await bcrypt.hash(UserData.password, 10);
    const userId = await userRepository.create({ ...UserData, password });

    return jwt.sign(
        { userId, email: UserData.email },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
}

// POST /login
export const loginUser = async (LoginData) => {
    const userByEmail = await userRepository.findByEmailWithPassword(LoginData.email);

    if (!userByEmail){
        throw createHttpError(401, "Identifiants invalides");
    }

    const isBcryptHash = /^\$2[aby]\$\d{2}\$/.test(userByEmail.password);
    const isMatchPassword = isBcryptHash
        ? await bcrypt.compare(LoginData.password, userByEmail.password)
        : LoginData.password === userByEmail.password;

    if (!isMatchPassword) {
        throw createHttpError(401, "Identifiants invalides");
    }

    if (!isBcryptHash) {
        const password = await bcrypt.hash(LoginData.password, 10);
        await userRepository.updatePassword(userByEmail.id, password);
    }

    // Création du token JWT
    const token = jwt.sign(
        { userId: userByEmail.id, email: userByEmail.email },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    return token;
}

// PUT /users/:id
export const updateUser = async (UserId, UserData) => {
    const updates = { ...UserData };
    if (updates.email && await userRepository.findByEmailExceptId(updates.email, UserId)) {
        throw createHttpError(409, "Cette adresse email est déjà utilisée");
    }
    if (updates.password) updates.password = await bcrypt.hash(updates.password, 10);
    if (updates.class_user !== undefined) {
        updates.class = updates.class_user;
        delete updates.class_user;
    }
    const updated = await userRepository.updateById(UserId, updates);
    if (!updated) throw createHttpError(404, "Utilisateur introuvable");
    return userRepository.findById(UserId);

}

//DELETE /users/:id
export const deleteUser = async (UserId) => {
    const deleted = await userRepository.deleteById(UserId);
    if (!deleted) throw createHttpError(404, "Utilisateur introuvable");

}
