// Importation de Zod pour la validation des schémas
import { z } from "zod";

// Schéma de la demande de réinitialisation du mot de passe.
export const forgotPasswordSchema = z.object({
    email: z.string()
        .trim()
        .max(255, "L'adresse email ne peut pas dépasser 255 caractères")
        .pipe(z.email("L'adresse email doit être valide"))
        .transform((email) => email.toLowerCase())
}).strict();

// Schéma de la réinitialisation d'un nouveau mot de passe d'un utilisateur.
export const resetPasswordSchema = z.object({

    token: z.string().min(1, "Le token est requis"),

    newPassword: z.string()
        .min(8, "Le mot de passe doit contenir au moins 8 caractères")
        .max(72, "Le mot de passe ne peut pas dépasser 72 caractères")
});
