// Importation de Zod pour la validation des schémas
import { z } from "zod";

// Constantes
const UINT32_MAX = 4294967295;

// Helper de validation de conversion d'une chaîne numérique en nombre.
const numericString = (pattern, schema = z.number()) => z.preprocess((value) =>
    typeof value === "string" && pattern.test(value)
        ? Number(value)
        : value,
    schema
);

// Helper de validation de conversion des chaînes en booléens.
const booleanString = z.preprocess((value) => {
        if (value === "true") return true;
        if (value === "false") return false;

        return value;
    },
    z.boolean()
);

// Helper de validation numérique d'un entier positif non signé.
const unsignedInteger = (label, { min = 0, defaultValue } = {}) => {

    let schema = numericString(
        /^\d+$/,
        z.number()
            .int(`${label} doit être un nombre entier`)
            .min(min, `${label} doit être supérieur ou égal à ${min}`)
            .max(UINT32_MAX, `${label} dépasse la valeur maximale autorisée`)
    );

    if (defaultValue !== undefined) {
        schema = schema.default(defaultValue);
    }

    return schema;
};

// Helpers de validation d'un identifiant positif.
const positiveId = (label) =>
    numericString(
        /^\d+$/,
        z.number()
            .int(`${label} doit être un nombre entier`)
            .positive(`${label} doit être supérieur à zéro`)
            .max(UINT32_MAX, `${label} dépasse la valeur maximale autorisée`)
    );

// Helpers de validation d'un identifiant positif d'un monstre.
const monsterId = positiveId("L’identifiant du monstre");

// Helpers de validation d'un identifiant positif d'un butin.
const lootId = positiveId("L’identifiant du butin");

// Helpers de validation du taux de chance de drop d'un butin.
const dropChance = numericString(
    /^\d+(?:\.\d{1,2})?$/,
    z.number()
        .min(0)
        .max(100)
        .refine(
            (value) => /^\d+(?:\.\d{1,2})?$/.test(String(value)),
            "Le taux de chance ne peut pas dépasser deux décimales"
        )
);

// Définition des champs lié à un monstre.
const monsterFields = {

    slug: z.string()
        .trim()
        .min(1, "L’identifiant du monstre est requis")
        .max(64, "L’identifiant du monstre ne peut pas dépasser 64 caractères")
        .regex(
            /^[a-z0-9]+(?:_[a-z0-9]+)*$/,
            "L’identifiant doit contenir uniquement des minuscules, chiffres et tirets bas"
        ),

    name: z.string()
        .trim()
        .min(1, "Le nom du monstre est requis")
        .max(100),

    description: z.string()
        .trim()
        .min(1, "La description du monstre est requise")
        .max(2000),

    image_url: z.string()
        .trim()
        .max(2048, "L'URL de l'image ne peut pas dépasser 2048 caractères")
        .pipe(z.url("L'URL de l'image doit être valide"))
        .nullable()
        .optional(),

    health: unsignedInteger("Les PV maximum", { min: 1 }),

    max_health: unsignedInteger("Les PV maximum", { min: 1 }),

    attack: unsignedInteger("L'attaque"),

    defense: unsignedInteger("La défense"),

    experience_reward: unsignedInteger("La récompense d'expérience"),

    is_available: booleanString
};

// Définition des champs lié à un butin.
const lootAssociationFields = {

    loot_id: lootId,

    drop_chance: dropChance,

    quantity_min: unsignedInteger("La quantité minimale", { min: 1 }),

    quantity_max: unsignedInteger("La quantité maximale", { min: 1 })
};


// Vérifie que la quantité minimale ne dépasse pas la quantité maximale.
const validateQuantityRange = (data) => data.quantity_min <= data.quantity_max;

// Vérifie qu'au moins un champ est fourni.
const validateNonEmptyObject = (data) => Object.keys(data).length > 0;

// Schéma de validation de l'identifiant d'un monstre.
export const monsterIdSchema = z.object({ id: monsterId }).strict();

// Schéma de validation de l'identifiant des butins d'un monstre.
export const monsterLootIdsSchema = z.object({ id: monsterId, lootId }).strict();

// Schéma de création d'un monstre.
export const createMonsterSchema = z.object(monsterFields).omit({ is_available: true }).strict();

// Schéma de base d'une association de butin.
const lootAssociationBaseSchema = z.object(lootAssociationFields).strict();

// Schéma complet d'une association de butin.
const lootAssociationSchema = lootAssociationBaseSchema.refine(
    validateQuantityRange,
    {
        message: "La quantité minimale ne peut pas dépasser la quantité maximale",
        path: ["quantity_min"]
    }
);

// Schéma d'ajout de butins à un monstre.
export const addMonsterLootsSchema = z.object({

    loots: z.array(lootAssociationSchema)
        .min(1, "Sélectionnez au moins un butin")
        .refine(
            (loots) =>
                new Set(loots.map(({ loot_id }) => loot_id)).size === loots.length,
            "Un même butin ne peut être sélectionné qu’une fois"
        )
}).strict();

// Schéma de mise à jour d'un monstre.
export const updateMonsterSchema = z.object(monsterFields)
    .partial()
    .strict()
    .refine(validateNonEmptyObject, {
        message: "Au moins un champ doit être fourni"
    });

// Schéma de mise à jour d'une association de butin
export const updateMonsterLootSchema = z.object({

    drop_chance: lootAssociationFields.drop_chance,

    quantity_min: lootAssociationFields.quantity_min,

    quantity_max: lootAssociationFields.quantity_max

}).strict().refine(validateQuantityRange, {
    message: "La quantité minimale ne peut pas dépasser la quantité maximale",
    path: ["quantity_min"]
});
