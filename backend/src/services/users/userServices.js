// Importation de la gestion des tokens JWT.
import jwt from "jsonwebtoken";

// Importation du hachage et vérification des mots de passe.
import bcrypt from "bcrypt";

// Importation de la récupération de la clé secrète JWT
import { jwtSecret } from "../../config/env.js";

// Importation de la fonction de création des erreurs HTTP.
import { createHttpError } from "../../utils/errors.js";

// Importation du repository liés à la gestion des utilisateurs.
import * as userRepository from "../../repositories/users/userRepository.js";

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
    let userId;

    try {
        userId = await userRepository.create({ ...UserData, password });
    } catch (error) {
        // Cas rare : email déjà pris entre la vérification et l'insertion.
        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Cette adresse email est déjà utilisée");
        }
        throw error;
    }

    return jwt.sign(
        { userId, email: UserData.email, role: "user" },
        jwtSecret,
        { expiresIn: "2h" }
    );
};

// POST /login
export const loginUser = async (LoginData) => {

    const userByEmail = await userRepository.findByEmailWithPassword(LoginData.email);

    if (!userByEmail){
        throw createHttpError(401, "Identifiants invalides");
    }

    const isMatchPassword = await bcrypt.compare(LoginData.password, userByEmail.password);

    if (!isMatchPassword) {
        throw createHttpError(401, "Identifiants invalides");
    }

    // Création du token JWT
    const token = jwt.sign(
        { userId: userByEmail.id, email: userByEmail.email, role: userByEmail.role },
        jwtSecret,
        { expiresIn: "2h" }
    );

    return token;
};

// PUT /users/:id
export const updateUser = async (UserId, UserData) => {

    const updates = { ...UserData };

    if (updates.email && await userRepository.findByEmailExceptId(updates.email, UserId)) {
        throw createHttpError(409, "Cette adresse email est déjà utilisée");
    }

    if (updates.class_user !== undefined) {
        updates.class = updates.class_user;
        delete updates.class_user;
    }

    let updated;

    try {
        updated = await userRepository.updateById(UserId, updates);
    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            throw createHttpError(409, "Cette adresse email est déjà utilisée");
        }
        throw error;
    }

    if (!updated) throw createHttpError(404, "Utilisateur introuvable");

    return userRepository.findById(UserId);
};

// PATCH /users/update-role/:id
export const updateUserRole = async (UserId, RoleData) => {

    const role = typeof RoleData === "string" ? RoleData : RoleData?.role;

    if (!role || !["user", "admin"].includes(role)) {
        throw createHttpError(400, "Le rôle fourni est invalide");
    }

    const updatedRole = await userRepository.updateRoleById(UserId, role);

    if (!updatedRole) throw createHttpError(404, "Utilisateur introuvable");

    return userRepository.findById(UserId);
};

//DELETE /users/:id
export const deleteUser = async (UserId) => {

    const deleted = await userRepository.deleteById(UserId);

    if (!deleted) { 
        throw createHttpError(404, "Utilisateur introuvable");
    }
};
