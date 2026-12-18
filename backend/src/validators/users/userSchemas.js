// Importation de Zod pour la validation des schémas
import { z } from "zod";

// Helpers de validation d'un identifiant positif.
const positiveId = z.coerce
    .number()
    .int("L'identifiant doit être un nombre entier")
    .positive("L'identifiant doit être supérieur à zéro");

// Helpers de validation d'un nom ou prénom d'un utilisateur.
const personName = (label) =>
    z.string()
        .trim()
        .min(1, `${label} est requis`)
        .max(100, `${label} ne peut pas dépasser 100 caractères`);

// Helpers de validation d'un mot de passe d'un utilisateur..
const password = z.string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères")
    .max(72, "Le mot de passe ne peut pas dépasser 72 caractères");

// Helpers de validation d'un email d'un utilisateur..
const email = z.string()
    .trim()
    .max(255, "L'adresse email ne peut pas dépasser 255 caractères")
    .pipe(z.email("L'adresse email doit être valide"))
    .transform((email) => email.toLowerCase());

// Définition des champs lié à un utilisateur.
const userFields = {

    lastname: personName("Le nom"),

    firstname: personName("Le prénom"),

    email,

    password,

    age: z.coerce.number()
        .int("L'âge doit être un nombre entier")
        .min(1, "L'âge doit être supérieur à zéro")
        .max(120, "L'âge ne peut pas dépasser 120 ans"),

    story: z.string()
        .max(5000, "L'histoire ne peut pas dépasser 5000 caractères"),

    gender: z.string()
        .trim()
        .min(1, "Le genre est requis")
        .max(30),

    weapon: z.string()
        .trim()
        .min(1, "L'arme est requise")
        .max(100),

    class_user: z.string()
        .trim()
        .min(1, "La classe est requise")
        .max(100)
};

// Validations métier que le nouveau mot de passe est différent de l'ancien.
const validateNewPassword = (data) => data.currentPassword !== data.newPassword;

// Validations métier que les deux nouveaux mots de passe correspondent.
const validatePasswordConfirmation = (data) => data.newPassword === data.confirmPassword;

// Schémas d'identifiants d'un utilisateur.
export const userIdSchema = z.object({ id: positiveId }).strict();

// Schémas de création d'un utilisateur.
export const createUserSchema = z.object(userFields).strict();

// Schémas de connexion d'un utilisateur.
export const loginSchema = z.object({ email: userFields.email, password: userFields.password}).strict();

// Schémas de mise à jour d'un utilisateur.
export const updateUserSchema = z.object(userFields)
    .omit({ password: true })
    .partial()
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
        message: "Au moins un champ doit être fourni"
    });

// Schémas de mise à jour du profil utilisateur.
export const updateProfileSchema = updateUserSchema;

// Schéma de modification du rôle utilisateur.
export const updateUserRoleSchema = z.object({ role: z.enum(["user", "admin"]) }).strict();

// Schéma de changement du mot de passe d'un utilisateur.
export const changePasswordSchema = z.object({
    currentPassword: userFields.password,
    newPassword: userFields.password,
    confirmPassword: userFields.password
})
    .refine(validatePasswordConfirmation, {
        path: ["confirmPassword"],
        message: "Les mots de passe ne correspondent pas"
    })
    .refine(validateNewPassword, {
        path: ["newPassword"],
        message: "Le nouveau mot de passe doit être différent de l'ancien"
    })
    .strict();

// Schéma de suppression du profil utilisateur.
export const deleteProfileSchema = z.object({
    password: userFields.password
}).strict();

// Schéma de modification de la quantité d'un objet de l'inventaire utilisateur.
export const removeQuantityInventorySchema = z.object({
    removeQuantity: z.coerce.number()
        .int("La quantité doit être un nombre entier")
        .positive("La quantité doit être supérieure à zéro")
}).strict();

// Schéma de vente de toute la quantité d'un objet de l'inventaire utilisateur.
export const sellInventoryItemParamsSchema = z.object({
    itemId: positiveId
}).strict();

// Schéma de vente d'un objet de l'inventaire utilisateur.
export const sellInventoryItemSchema = z.object({
    quantity: z.coerce.number()
        .int("La quantité doit être un nombre entier")
        .positive("La quantité doit être supérieure à zéro")
}).strict();

export const useInventoryItemBodySchema = z.object({
    quantity: z.number()
        .int("La quantité doit être un nombre entier")
        .positive("La quantité doit être supérieure à 0")
        .max(4294967295, "La quantité est trop élevée")
        .default(1)
}).strict().optional().default({ quantity: 1 });
