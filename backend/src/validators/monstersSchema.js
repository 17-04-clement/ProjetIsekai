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
    experience_reward: unsignedInteger("La récompense d'expérience"),
    is_available: z.preprocess(
        (value) => value === "true" ? true : value === "false" ? false : value,
        z.boolean()
    )
};

const monsterId = z.preprocess(
    (value) => typeof value === "string" && /^\d+$/.test(value) ? Number(value) : value,
    z.number()
        .int("L’identifiant du monstre doit être un nombre entier")
        .positive("L’identifiant du monstre doit être supérieur à zéro")
        .max(4294967295, "L’identifiant du monstre dépasse la valeur maximale autorisée")
);

const lootId = z.preprocess(
    (value) => typeof value === "string" && /^\d+$/.test(value) ? Number(value) : value,
    z.number()
        .int("L’identifiant du butin doit être un nombre entier")
        .positive("L’identifiant du butin doit être supérieur à zéro")
        .max(4294967295, "L’identifiant du butin dépasse la valeur maximale autorisée")
);

export const monsterIdSchema = z.object({ id: monsterId }).strict();

export const createMonsterSchema = z.object({
    slug: monsterFields.slug,
    name: monsterFields.name,
    description: monsterFields.description,
    image_url: monsterFields.image_url,
    max_health: monsterFields.max_health,
    attack: monsterFields.attack,
    defense: monsterFields.defense,
    experience_reward: unsignedInteger("La récompense d'expérience", { defaultValue: 0 })
}).strict();

const lootAssociationFields = {
    loot_id: lootId,
    drop_chance: z.preprocess(
        (value) => typeof value === "string" && /^\d+(?:\.\d{1,2})?$/.test(value) ? Number(value) : value,
        z.number().min(0).max(100)
    ),
    quantity_min: unsignedInteger("La quantité minimale", { min: 1 }),
    quantity_max: unsignedInteger("La quantité maximale", { min: 1 })
};

const lootAssociationBaseSchema = z.object(lootAssociationFields).strict();

const lootAssociation = lootAssociationBaseSchema.refine((loot) => loot.quantity_min <= loot.quantity_max, {
    message: "La quantité minimale ne peut pas dépasser la quantité maximale",
    path: ["quantity_min"]
});

export const addMonsterLootsSchema = z.object({
    loots: z.array(lootAssociation)
        .min(1, "Sélectionnez au moins un butin")
        .refine((loots) => new Set(loots.map(({ loot_id }) => loot_id)).size === loots.length,
            "Un même butin ne peut être sélectionné qu’une fois")
}).strict();

export const updateMonsterLootSchema = z.object({
    drop_chance: lootAssociationFields.drop_chance,
    quantity_min: lootAssociationFields.quantity_min,
    quantity_max: lootAssociationFields.quantity_max
}).strict().refine((loot) => loot.quantity_min <= loot.quantity_max, {
    message: "La quantité minimale ne peut pas dépasser la quantité maximale",
    path: ["quantity_min"]
});

export const monsterLootIdsSchema = z.object({
    id: monsterId,
    lootId
}).strict();

export const updateMonsterSchema = z.object(monsterFields)
    .partial()
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
        message: "Au moins un champ doit être fourni"
    });
