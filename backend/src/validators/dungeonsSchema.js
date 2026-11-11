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
    name: dungeonFields.name,
    required_level: dungeonFields.required_level,
    gold_min: dungeonFields.gold_min,
    gold_max: dungeonFields.gold_max,
    description: dungeonFields.description,
    image_url: dungeonFields.image_url
}).strict().refine((data) => data.gold_min <= data.gold_max, {
    message: "L'or minimum ne peut pas dépasser l'or maximum",
    path: ["gold_min"]
});

const monsterId = z.preprocess(
    (value) => typeof value === "string" && /^\d+$/.test(value) ? Number(value) : value,
    z.number()
        .int("L’identifiant du monstre doit être un nombre entier")
        .positive("L’identifiant du monstre doit être supérieur à zéro")
        .max(4294967295, "L’identifiant du monstre dépasse la valeur maximale autorisée")
);

export const addDungeonMonsterSchema = z.object({
    monster_ids: z.array(monsterId)
        .min(1, "Sélectionnez au moins un monstre")
        .refine((ids) => new Set(ids).size === ids.length, "Un même monstre ne peut être sélectionné qu’une fois")
}).strict();

const dungeonMonsterPosition = z.preprocess(
    (value) => typeof value === "string" && /^\d+$/.test(value) ? Number(value) : value,
    z.number()
        .int("La position du monstre doit être un nombre entier")
        .positive("La position du monstre doit être supérieure à zéro")
        .max(4294967295, "La position du monstre dépasse la valeur maximale autorisée")
);

export const dungeonMonsterPositionSchema = z.object({
    id: dungeonId,
    position: dungeonMonsterPosition
}).strict();

export const updateDungeonMonsterPositionSchema = z.object({
    new_position: dungeonMonsterPosition
}).strict();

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
