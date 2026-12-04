// Importation de Zod pour la validation des schémas
import { z } from "zod";

// Constantes
const UINT32_MAX = 4294967295;

// Helpers de validation d'un identifiant positif d'un objet.
const itemId = z.preprocess((value) =>
    typeof value === "string" && /^\d+$/.test(value)
        ? Number(value)
        : value,
    z.number()
        .int("L’identifiant de l'objet doit être un nombre entier")
        .positive("L’identifiant de l'objet doit être supérieur à zéro")
        .max(UINT32_MAX, "L’identifiant de l'objet dépasse la valeur maximale autorisée")
);

// Définition des champs lié à un objet.
const itemFields = {

    slug: z.string()
        .trim()
        .min(1, "L’identifiant de l'objet est requis")
        .max(64, "L’identifiant de l'objet ne peut pas dépasser 64 caractères")
        .regex(
            /^[a-z0-9]+(?:_[a-z0-9]+)*$/,
            "L’identifiant doit contenir uniquement des minuscules, chiffres et tirets bas"
        ),

    name: z.string()
        .trim()
        .min(1, "Le nom de l'objet est requis")
        .max(100, "Le nom de l'objet ne peut pas dépasser 100 caractères"),

    description: z.string()
        .trim()
        .min(1, "La description de l'objet est requise")
        .max(1000, "La description de l'objet ne peut pas dépasser 1 000 caractères"),

    image_url: z.string()
        .trim()
        .max(2048, "L'URL de l'image ne peut pas dépasser 2048 caractères")
        .pipe(z.url("L'URL de l'image doit être valide"))
        .nullable()
        .optional()
};

// Schéma de validation de l'identifiant d'un objet.
export const itemIdSchema = z.object({ id: itemId }).strict();

// Schéma de création d'un objet.
export const createItemSchema = z.object(itemFields).strict();

// Schéma de mise à jour d'un objet.
export const updateItemSchema = z.object(itemFields)
    .partial()
    .strict()
    .refine(
        (data) => Object.keys(data).length > 0,
        {
            message: "Au moins un champ doit être fourni"
        }
    );
