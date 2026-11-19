// Importation de Zod pour la validation des schémas
import { z } from "zod";

// -----------------------------------------------------------------------------
// Constantes
// -----------------------------------------------------------------------------

const UINT32_MAX = 4294967295;

// -----------------------------------------------------------------------------
// Helpers de conversion
// -----------------------------------------------------------------------------

// Conversion d'une chaîne numérique en nombre.
const numericString = (pattern, schema = z.number()) =>
    z.preprocess(
        (value) =>
            typeof value === "string" && pattern.test(value)
                ? Number(value)
                : value,
        schema
    );

// Conversion des chaînes en booléens.
const booleanString = z.preprocess(
    (value) => {
        if (value === "true") return true;
        if (value === "false") return false;

        return value;
    },
    z.boolean()
);

// -----------------------------------------------------------------------------
// Helpers de validation numérique
// -----------------------------------------------------------------------------

// Validation d'un entier positif non signé.
const unsignedInteger = (
    label,
    { min = 0, defaultValue } = {}
) => {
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

// Validation d'un identifiant numérique positif.
const positiveId = (label) =>
    numericString(
        /^\d+$/,
        z.number()
            .int(`${label} doit être un nombre entier`)
            .positive(`${label} doit être supérieur à zéro`)
            .max(UINT32_MAX, `${label} dépasse la valeur maximale autorisée`)
    );

// Helpers de validation d'un slug.
const slug = (label) =>
    z.string()
        .trim()
        .min(1, `L’identifiant ${label} est requis`)
        .max(64, `L’identifiant ${label} ne peut pas dépasser 64 caractères`)
        .regex(
            /^[a-z0-9]+(?:_[a-z0-9]+)*$/,
            "L’identifiant doit contenir uniquement des minuscules, chiffres et tirets bas"
        );

// Helpers de validation d'un identifiant positif d'un donjon.
const dungeonId = slug("du donjon");

// Helpers de validation d'un identifiant positif d'un monstre.
const monsterId = positiveId("L’identifiant du monstre");

// Helpers de validation de la position d'un monstre dans un donjon.
const dungeonMonsterPosition = positiveId("La position du monstre");

// Définition des champs lié à un donjon.
const dungeonFields = {

    name: z.string()
        .trim()
        .min(1, "Le nom du donjon est requis")
        .max(100),

    required_level: unsignedInteger(
        "Le niveau requis",
        { min: 1 }
    ),

    gold_min: unsignedInteger(
        "L'or minimum"
    ),

    gold_max: unsignedInteger(
        "L'or maximum"
    ),

    description: z.string()
        .trim()
        .min(1, "La description du donjon est requise")
        .max(2000),

    is_active: booleanString,

    image_url: z.string()
        .trim()
        .max(2048, "L'URL de l'image ne peut pas dépasser 2048 caractères")
        .pipe(z.url("L'URL de l'image doit être valide"))
        .nullable()
        .optional()
};

// Validations métier que l'or minimum ne dépasse pas l'or maximum.
const validateGoldRange = (data) => data.gold_min === undefined || data.gold_max === undefined || data.gold_min <= data.gold_max;

// Validations métier qu'au moins un élément est sélectionné.
const validateUniqueIds = (ids) => new Set(ids).size === ids.length;

// Validations métier qu'au moins un champ est fourni.
const validateNonEmptyObject = (data) => Object.keys(data).length > 0;

// Schémas d'identifiants d'un donjon.
export const dungeonIdSchema = z.object({ id: dungeonId }).strict();

// Schémas de la position des monstres dans un donjon.
export const dungeonMonsterPositionSchema = z.object({ id: dungeonId, position: dungeonMonsterPosition }).strict();

// Schéma de création d'un donjon.
export const createDungeonSchema = z.object({
    id: dungeonId,
    ...dungeonFields,
    gold_min: dungeonFields.gold_min.default(0),
    gold_max: dungeonFields.gold_max.default(0)
}).omit({ is_active: true}).strict().refine(
    validateGoldRange, 
    {
        message: "L'or minimum ne peut pas dépasser l'or maximum",
        path: ["gold_min"]
    }
);

// Schéma d'ajout de monstres à un donjon.
export const addDungeonMonsterSchema = z.object({monster_ids: z.array(monsterId).min(1, "Sélectionnez au moins un monstre")
    .refine(
        validateUniqueIds,
        "Un même monstre ne peut être sélectionné qu’une seule fois"
    )
}).strict();

// Schéma de mise à jour de la position des monstres dans un donjon.
export const updateDungeonMonsterPositionSchema = z.object({ new_position: dungeonMonsterPosition }).strict();

// Schéma de mise à jour d'un donjon.
export const updateDungeonSchema = z.object(dungeonFields)
    .partial()
    .strict()
    .refine(validateNonEmptyObject, {
        message: "Au moins un champ doit être fourni"
    })
    .refine(validateGoldRange, {
        message: "L'or minimum ne peut pas dépasser l'or maximum",
        path: ["gold_min"]
    });
