import { z } from "zod";

const unsignedInteger = (label, { min = 0, defaultValue } = {}) => {
    let schema = z.preprocess(
        (value) => typeof value === "string" && /^\d+$/.test(value) ? Number(value) : value,
        z.number()
            .int(`${label} doit être un nombre entier`)
            .min(min, `${label} doit être supérieur ou égal à ${min}`)
            .max(4294967295, `${label} dépasse la valeur maximale autorisée`)
    );

    if (defaultValue !== undefined) {
        schema = schema.default(defaultValue);
    }

    return schema;
};

const monsterFields = {
    slug: z.string()
        .trim()
        .min(1, "L’identifiant du monstre est requis")
        .max(64, "L’identifiant du monstre ne peut pas dépasser 64 caractères")
        .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/, "L’identifiant doit contenir uniquement des minuscules, chiffres et tirets bas"),
    name: z.string().trim().min(1, "Le nom du monstre est requis").max(100),
    description: z.string().trim().min(1, "La description du monstre est requise").max(2000),
    image_url: z.string()
        .trim()
        .url("L'URL de l'image doit être valide")
        .max(2048, "L'URL de l'image ne peut pas dépasser 2048 caractères")
        .nullable()
        .optional(),
    max_health: unsignedInteger("Les PV maximum", { min: 1 }),
    attack: unsignedInteger("L'attaque"),
    defense: unsignedInteger("La défense"),
    experience_reward: unsignedInteger("La récompense d'expérience")
};

const monsterId = z.preprocess(
    (value) => typeof value === "string" && /^\d+$/.test(value) ? Number(value) : value,
    z.number()
        .int("L’identifiant du monstre doit être un nombre entier")
        .positive("L’identifiant du monstre doit être supérieur à zéro")
        .max(4294967295, "L’identifiant du monstre dépasse la valeur maximale autorisée")
);

export const monsterIdSchema = z.object({ id: monsterId }).strict();

export const createMonsterSchema = z.object({
    ...monsterFields,
    experience_reward: unsignedInteger("La récompense d'expérience", { defaultValue: 0 })
}).strict();

export const updateMonsterSchema = z.object(monsterFields)
    .partial()
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
        message: "Au moins un champ doit être fourni"
    });
