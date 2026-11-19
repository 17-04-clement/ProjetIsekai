// Importation de Zod pour la validation des schémas
import { z } from "zod";

// Constantes
const UINT32_MAX = 4294967295;

// Helpers de validation d'un identifiant positif d'un butin.
const lootId = z.preprocess((value) =>
    typeof value === "string" && /^\d+$/.test(value)
        ? Number(value)
        : value,
    z.number()
        .int("L’identifiant du loot doit être un nombre entier")
        .positive("L’identifiant du loot doit être supérieur à zéro")
        .max(UINT32_MAX, "L’identifiant du loot dépasse la valeur maximale autorisée")
);

// Définition des champs lié à un butin.
const lootFields = {

    slug: z.string()
        .trim()
        .min(1, "L’identifiant du loot est requis")
        .max(64, "L’identifiant du loot ne peut pas dépasser 64 caractères")
        .regex(
            /^[a-z0-9]+(?:_[a-z0-9]+)*$/,
            "L’identifiant doit contenir uniquement des minuscules, chiffres et tirets bas"
        ),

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
        .max(2048, "L'URL de l'image ne peut pas dépasser 2048 caractères")
        .pipe(z.url("L'URL de l'image doit être valide"))
        .nullable()
        .optional()
};

// Schéma de validation de l'identifiant d'un butin.
export const lootIdSchema = z.object({ id: lootId }).strict();

// Schéma de création d'un butin.
export const createLootSchema = z.object(lootFields).strict();

// Schéma de mise à jour d'un butin.
export const updateLootSchema = z.object(lootFields)
    .partial()
    .strict()
    .refine(
        (data) => Object.keys(data).length > 0,
        {
            message: "Au moins un champ doit être fourni"
        }
    );
