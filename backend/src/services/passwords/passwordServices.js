// Importation de la gestion des opérations cryptographiques (hash, génération de clés, etc.)
import crypto from "crypto";

// Importation du hachage et vérification des mots de passe.
import bcrypt from "bcrypt";

// Importation de l'URL du frontend depuis le fichier de configuration des variables d'environnement.
import { frontendUrl } from "../../config/env.js";

// Importation de la fonction de création des erreurs HTTP.
import { createHttpError } from "../../utils/errors.js";

// Importation du repository liés à la gestion des utilisateurs et du profile.
import * as userRepository from "../../repositories/users/userRepository.js";
import * as profileRepository from "../../repositories/profile/profileRepository.js";
import * as passwordRepository from "../../repositories/passwords/passwordRepository.js";

// Importation du service liés à la récupération du mot de passe par email.
import * as mailService from "../mailService.js";

// POST /forgot-password
export const forgotPassword = async (email) => {

    const user = await userRepository.findByEmail(email);

    if (!user) {
        return;
    }
    
    const token = crypto.randomBytes(32).toString("hex");

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

    await passwordRepository.createPasswordResetToken(user.id, tokenHash, expiresAt);

    const resetLink = `${frontendUrl.replace(/\/+$/, "")}/reset-password/${token}`;

    await mailService.sendPasswordResetEmail(user.email, resetLink);

    return token;
};

// POST /password/reset-password
export const resetPassword = async (token, newPassword) => {

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    const resetToken = await passwordRepository.findValidToken(tokenHash);

    if (!resetToken) {
        throw createHttpError(400, "Le lien de réinitialisation est invalide ou expiré");
    }

    const password = await bcrypt.hash(newPassword, 10);

    await profileRepository.updatePassword(resetToken.user_id, password);
    await passwordRepository.deleteById(resetToken.id);
};
