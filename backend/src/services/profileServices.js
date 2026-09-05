import bcrypt from "bcrypt";
import * as profileRepository from "../repositories/profileRepository.js";
import { createHttpError } from "../utils/errors.js";

// GET /me
export const getProfileById = async (UserId) => {

    const user = await profileRepository.findById(UserId);
    if (!user) throw createHttpError(404, "Utilisateur introuvable");
    return user;
};

// PATCH /me/update
export const updateProfile = async (UserId, UserData) => {
    const allowedFields = [
        "lastname",
        "firstname",
        "email",
        "password",
        "age",
        "story",
        "sex",
        "weapon",
        "class_user"
    ];

    const updates = {};

    if (UserData.email && await profileRepository.findByEmailExceptId(UserData.email, UserId)) {
        throw createHttpError(409, "Cette adresse email est déjà utilisée");
    }

    // Si mot de passe est fourni, on le hash
    if (UserData.password) {
        updates.password = await bcrypt.hash(UserData.password, 10);
    }

    for (const field of allowedFields) {
        if (UserData[field] !== undefined && field !== "password") {
            const dbField = field === "class_user" ? "class" : field;
            updates[dbField] = UserData[field];
        }
    }

    await profileRepository.updateById(UserId, updates);
    return profileRepository.findById(UserId);
};

// DELETE /me/delete
export const deleteProfile = async (UserId, PasswordUser) => {

    // 1. récupérer le user en base
    const user = await profileRepository.findByIdWithPassword(UserId);
    if (!user) throw createHttpError(404, "Utilisateur introuvable");

    // 2. vérifier le mot de passe
    const isValid = await bcrypt.compare(PasswordUser, user.password);

    if (!isValid) {
        throw createHttpError(401, "Mot de passe incorrect");
    }

    // 3. supprimer le compte
    return profileRepository.deleteById(UserId);
}
