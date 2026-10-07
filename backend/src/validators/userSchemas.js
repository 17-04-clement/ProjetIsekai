import { z } from "zod";

const userFields = {
    lastname: z.string().trim().min(1).max(100),
    firstname: z.string().trim().min(1).max(100),
    email: z.string().trim().max(255).pipe(z.email()).transform((email) => email.toLowerCase()),
    password: z.string().min(8, "Le mot de passe doit contenir au moins 8 caractères").max(72),
    age: z.coerce.number().int().min(1).max(120),
    story: z.string().max(5000),
    gender: z.string().trim().min(1).max(30),
    weapon: z.string().trim().min(1).max(100),
    class_user: z.string().trim().min(1).max(100)
};

export const createUserSchema = z.object(userFields).strict();

export const loginSchema = z.object({
    email: userFields.email,
    password: userFields.password
}).strict();

export const updateUserSchema = z.object(userFields).omit({ password: true }).partial().strict();

export const updateProfileSchema = updateUserSchema;

export const changePasswordSchema = z.object({
    currentPassword: userFields.password,
    newPassword: userFields.password,
    confirmPassword: userFields.password
}).refine((data) => data.newPassword === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Les mots de passe ne correspondent pas"
}).refine((data) => data.currentPassword !== data.newPassword, {
    path: ["newPassword"],
    message: "Le nouveau mot de passe doit être différent de l'ancien"
}).strict();

export const userIdSchema = z.object({
    id: z.coerce.number().int().positive()
}).strict();

export const deleteProfileSchema = z.object({
    password: userFields.password
}).strict();
