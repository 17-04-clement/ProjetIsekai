import { z } from "zod";

const userFields = {
    lastname: z.string().trim().min(1).max(100),
    firstname: z.string().trim().min(1).max(100),
    email: z.string().trim().email().max(255).transform((email) => email.toLowerCase()),
    password: z.string().min(8).max(72),
    age: z.coerce.number().int().min(1).max(120),
    story: z.string().max(5000),
    sex: z.string().trim().min(1).max(30),
    weapon: z.string().trim().min(1).max(100),
    class_user: z.string().trim().min(1).max(100)
};

export const createUserSchema = z.object(userFields).strict();

export const loginSchema = z.object({
    email: userFields.email,
    password: userFields.password
}).strict();

export const updateUserSchema = z.object(userFields).partial().strict();

export const updateProfileSchema = updateUserSchema;

export const userIdSchema = z.object({
    id: z.coerce.number().int().positive()
}).strict();

export const deleteProfileSchema = z.object({
    password: userFields.password
}).strict();
