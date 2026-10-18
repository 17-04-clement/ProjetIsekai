import crypto from "crypto";
import bcrypt from "bcrypt";

import * as userRepository from "../repositories/userRepository.js";
import * as passwordRepository from "../repositories/passwordRepository.js";

import * as mailService from "./mailService.js";

import { frontendUrl } from "../config/env.js";

import { createHttpError } from "../utils/errors.js";

export const forgotPassword = async (email) => {
    const user = await userRepository.findByEmail(email);

    if (!user) {
        return;
    }
    
    const token = crypto.randomBytes(32).toString("hex");

    const tokenHash = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

    const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

    await passwordRepository.createPasswordResetToken(
        user.id, 
        tokenHash, 
        expiresAt
    );

    const resetLink = `${frontendUrl.replace(/\/+$/, "")}/reset-password/${token}`;

    await mailService.sendPasswordResetEmail(user.email, resetLink);

    return token;

};

export const resetPassword = async (token, newPassword) => {
    const tokenHash = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

    const resetToken = await passwordRepository.findValidToken(tokenHash);

    if (!resetToken) {
        throw createHttpError(400, "Le lien de réinitialisation est invalide ou expiré");
    }

    const password = await bcrypt.hash(newPassword, 10);

    await userRepository.updatePassword(resetToken.user_id, password);

    await passwordRepository.deleteById(resetToken.id);
};
