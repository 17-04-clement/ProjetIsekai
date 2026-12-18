// Importation de Zod pour la validation des schémas
import { z } from "zod";

// Constantes
const UINT32_MAX = 4294967295;
const ITEM_EFFECT_TYPES = ["grant_experience", "combat_potion_hp", "combat_potion_mana"];

const effectType = z.preprocess((value) =>
    value === undefined || value === "" ? null : value,
    z.string()
        .trim()
        .min(1, "Le type d'effet est requis")
        .max(100, "Le type d'effet ne peut pas dépasser 100 caractères")
        .nullable()
).refine(
    (value) => value === null || ITEM_EFFECT_TYPES.includes(value),
    "Le type d'effet sélectionné est invalide"
);

const effectValue = z.preprocess((value) =>
    value === undefined || value === "" || value === null ? null : Number(value),
    z.number()
        .int("La valeur de l'effet doit être un nombre entier")
        .positive("La valeur de l'effet doit être supérieure à zéro")
        .max(UINT32_MAX, "La valeur de l'effet dépasse la limite autorisée")
        .nullable()
);

const validateCreateItemEffects = (data, context) => {

    if (data.type === "Potion") {

        if (data.effect_type === null) {

            context.addIssue({
                code: "custom",
                path: ["effect_type"],
                message: "Le type d'effet est requis pour une potion"
            });
        }

        if (data.effect_value === null) {
    
            context.addIssue({
                code: "custom",
                path: ["effect_value"],
                message: "La valeur de l'effet est requise pour une potion"
            });
        }

        return;
    }

    if (data.effect_type !== null || data.effect_value !== null) {

        context.addIssue({
            code: "custom",
            path: ["effect_type"],
            message: "Seules les potions peuvent avoir un effet"
        });
    }
};

const validateUpdateItemEffects = (data, context) => {

    const hasEffectType = data.effect_type !== undefined;
    const hasEffectValue = data.effect_value !== undefined;

    if (!hasEffectType && !hasEffectValue) {
        return;
    }

    if (hasEffectType !== hasEffectValue) {

        context.addIssue({
            code: "custom",
            path: [hasEffectType ? "effect_value" : "effect_type"],
            message: "Le type et la valeur de l'effet doivent être modifiés ensemble"
        });

        return;
    }

    const hasEffect = data.effect_type !== null || data.effect_value !== null;

    if (data.type === "Potion" && !hasEffect) {

        context.addIssue({
            code: "custom",
            path: ["effect_type"],
            message: "Une potion doit conserver un effet"
        });

    } else if (data.type !== undefined && data.type !== "Potion" && hasEffect) {

        context.addIssue({
            code: "custom",
            path: ["effect_type"],
            message: "Seules les potions peuvent avoir un effet"
        });

    } else if ((data.effect_type === null) !== (data.effect_value === null)) {

        context.addIssue({
            code: "custom",
            path: ["effect_value"],
            message: "Le type et la valeur de l'effet doivent être renseignés ensemble"
        });
    }
};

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

    type: z.string()
        .trim()
        .min(1, "Le type de l'objet est requis")
        .max(100, "Le type de l'objet ne peut pas dépasser 100 caractères"),

    sell_price: z.coerce.number()
        .int("Le prix de vente doit être un nombre entier")
        .nonnegative("Le prix de vente ne peut pas être négatif")
        .max(UINT32_MAX, "Le prix de vente dépasse la valeur maximale autorisée"),

    effect_type: effectType,

    effect_value: effectValue,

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
export const createItemSchema = z.object(itemFields).strict().superRefine(validateCreateItemEffects);

// Schéma de mise à jour d'un objet.
export const updateItemSchema = z.object(itemFields)
    .partial()
    .strict()
    .superRefine(validateUpdateItemEffects)
    .refine(
        (data) => Object.keys(data).length > 0,
        {
            message: "Au moins un champ doit être fourni"
        }
    );
