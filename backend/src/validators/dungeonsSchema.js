import { z } from "zod";

const dungeonId = z.string()
    .trim()
    .min(1, "L’identifiant du donjon est requis")
    .max(64, "L’identifiant du donjon ne peut pas dépasser 64 caractères")
    .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/, "L’identifiant doit contenir uniquement des minuscules, chiffres et tirets bas");

const dungeonFields = {
    name: z.string().trim().min(1, "Le nom du donjon est requis").max(100),
    required_level: z.preprocess(
        (value) => typeof value === "string" && /^\d+$/.test(value) ? Number(value) : value,
        z.number()
            .int()
            .positive("Le niveau requis doit être supérieur à zéro")
            .max(4294967295, "Le niveau requis dépasse la valeur maximale autorisée")
    ),
    gold_min: z.preprocess(
        (value) => typeof value === "string" && /^\d+$/.test(value) ? Number(value) : value,
        z.number()
            .int()
            .min(0, "L'or minimum ne peut pas être négatif")
            .max(4294967295, "L'or minimum dépasse la valeur maximale autorisée")
            .default(0)
    ),
    gold_max: z.preprocess(
        (value) => typeof value === "string" && /^\d+$/.test(value) ? Number(value) : value,
        z.number()
            .int()
            .min(0, "L'or maximum ne peut pas être négatif")
            .max(4294967295, "L'or maximum dépasse la valeur maximale autorisée")
            .default(0)
    ),
    description: z.string().trim().min(1, "La description du donjon est requise").max(2000),
    is_active: z.preprocess(
        (value) => value === "true" ? true : value === "false" ? false : value,
        z.boolean().default(true)
    ),
    image_url: z.string()
        .trim()
        .url("L'URL de l'image doit être valide")
        .max(2048, "L'URL de l'image ne peut pas dépasser 2048 caractères")
        .nullable()
        .optional()
};

export const dungeonIdSchema = z.object({ id: dungeonId }).strict();

export const createDungeonSchema = z.object({
    id: dungeonId,
    ...dungeonFields
}).strict().refine((data) => data.gold_min <= data.gold_max, {
    message: "L'or minimum ne peut pas dépasser l'or maximum",
    path: ["gold_min"]
});

export const updateDungeonSchema = z.object({
    ...dungeonFields
}).partial().strict()
    .refine((data) => Object.keys(data).length > 0, {
        message: "Au moins un champ doit être fourni"
    })
    .refine(
        (data) => data.gold_min === undefined || data.gold_max === undefined || data.gold_min <= data.gold_max,
        {
            message: "L'or minimum ne peut pas dépasser l'or maximum",
            path: ["gold_min"]
        }
    );
