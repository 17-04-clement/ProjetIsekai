import { z } from "zod";

const lootId = z.preprocess(
    (value) => typeof value === "string" && /^\d+$/.test(value) ? Number(value) : value,
    z.number()
        .int("L’identifiant du loot doit être un nombre entier")
        .positive("L’identifiant du loot doit être supérieur à zéro")
        .max(4294967295, "L’identifiant du loot dépasse la valeur maximale autorisée")
);

const lootFields = {
    slug: z.string()
        .trim()
        .min(1, "L’identifiant du loot est requis")
        .max(64, "L’identifiant du loot ne peut pas dépasser 64 caractères")
        .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/, "L’identifiant doit contenir uniquement des minuscules, chiffres et tirets bas"),
    name: z.string()
        .trim()
        .min(1, "Le nom du loot est requis")
        .max(100, "Le nom du loot ne peut pas dépasser 100 caractères"),
    description: z.string()
        .trim()
        .min(1, "La description du loot est requise")
        .max(1000, "La description du loot ne peut pas dépasser 1 000 caractères"),
    image_url: z.string()
        .trim()
        .url("L'URL de l'image doit être valide")
        .max(2048, "L'URL de l'image ne peut pas dépasser 2048 caractères")
        .nullable()
        .optional()
};

export const lootIdSchema = z.object({ id: lootId }).strict();
export const createLootSchema = z.object(lootFields).strict();
export const updateLootSchema = z.object(lootFields).partial().strict();
