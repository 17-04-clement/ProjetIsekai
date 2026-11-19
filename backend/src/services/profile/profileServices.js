// Importation du hachage et vérification des mots de passe.
import bcrypt from "bcrypt";

// Importation de la fonction de création des erreurs HTTP.
import { createHttpError } from "../../utils/errors.js";

// Importation du repository liés à la gestion du profil utilisateur.
import * as profileRepository from "../../repositories/profile/profileRepository.js";

// GET /me
export const getProfileById = async (UserId) => {

    const user = await profileRepository.findById(UserId);

    if (!user) {
        throw createHttpError(404, "Utilisateur introuvable")
    };

    return user;
};

// PATCH /me/update
export const updateProfile = async (UserId, UserData) => {

    const allowedFields = [
        "lastname",
        "firstname",
        "email",
        "age",
        "story",
        "gender",
        "weapon",
        "class_user"
    ];

    const updates = {};

    if (UserData.email && await profileRepository.findByEmailExceptId(UserData.email, UserId)) {
        throw createHttpError(409, "Cette adresse email est déjà utilisée");
    }

    for (const field of allowedFields) {

        if (UserData[field] !== undefined) {

            const dbField = field === "class_user" ? "class" : field;

            updates[dbField] = UserData[field];
        }
    }

    if (updates.class !== undefined) {
        await profileRepository.updateByIdWithClassChange(UserId, updates);
    } else {
        await profileRepository.updateById(UserId, updates);
    }

    return profileRepository.findById(UserId);
};

// PATCH /me/password
export const changePassword = async (UserId, PasswordData) => {

    const user = await profileRepository.findByIdWithPassword(UserId);

    if (!user) throw createHttpError(404, "Utilisateur introuvable");

    const isCurrentPasswordValid = await bcrypt.compare(PasswordData.currentPassword, user.password);

    if (!isCurrentPasswordValid) {
        throw createHttpError(401, "Mot de passe actuel incorrect");
    }

    const newPassword = await bcrypt.hash(PasswordData.newPassword, 10);

    await profileRepository.updatePassword(UserId, newPassword);
};

// DELETE /me/delete
export const deleteProfile = async (UserId, PasswordUser) => {

    const user = await profileRepository.findByIdWithPassword(UserId);

    if (!user) {
        throw createHttpError(404, "Utilisateur introuvable");
    }

    const isValid = await bcrypt.compare(PasswordUser, user.password);

    if (!isValid) {
        throw createHttpError(401, "Mot de passe incorrect");
    }

    return profileRepository.deleteById(UserId);
};
