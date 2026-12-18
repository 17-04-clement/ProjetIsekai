// Importation de Zod pour la validation des schémas
import { z } from "zod";

const UINT32_MAX = 4294967295;

// Schéma de l'introduction du jeu.
export const markIntroductionSeenSchema = z.object({}).strict();

// Schéma pour la validation de la persistance (sauvegarde) pendant le combat d'un donjon.
export const dungeonCombatParamsSchema = z.object({
    id: z.string().trim().min(1).max(64)
}).strict();

// Schéma pour la validation de l'action du joueur pendant le combat d'un donjon.
export const dungeonCombatActionSchema = z.object({
    action: z.enum(["attack", "defend", "potion", "skill"]),
    turn: z.number().int().positive()
}).strict();

// Schéma pour la validation de l'identifiant d'un donjon pendant le combat d'un donjon.
export const userDungeonParamsSchema = z.object({
    dungeonId: z.string().trim().min(1).max(64)
}).strict();

// Schéma pour la validation de l'identifiant de l'objet pour l'inventaire du magasin du jeu.
export const gameShopParamsSchema = z.object({

    itemId: z.coerce.number()
        .int("L’identifiant de l'objet doit être un nombre entier")
        .positive("L’identifiant de l'objet doit être supérieur à zéro")
        .max(UINT32_MAX, "L’identifiant de l'objet dépasse la valeur maximale autorisée")

}).strict();

// Schéma pour l'ajout d'un objet existant dans le magasin.
export const gameShopCreateSchema = z.object({

    item_id: z.number()
        .int("L’identifiant de l'objet doit être un nombre entier")
        .positive("L’identifiant de l'objet doit être supérieur à zéro")
        .max(UINT32_MAX, "L’identifiant de l'objet dépasse la valeur maximale autorisée"),

    is_available: z.boolean().optional()

}).strict();

// Schéma pour la modification d'un objet du magasin.
export const gameShopUpdateSchema = z.object({

    price: z.number()
        .int("Le prix doit être un nombre entier")
        .nonnegative("Le prix ne peut pas être négatif")
        .max(UINT32_MAX, "Le prix dépasse la valeur maximale autorisée")
        .optional(),

    is_available: z.boolean().optional()

}).strict()
    .refine((data) => Object.keys(data).length > 0, {
        message: "Au moins un champ doit être fourni"
    });

// Schéma pour l'achat d'un objet au magasin.
export const gameShopBuyItemSchema = z.object({
    quantity: z.number()
        .int("La quantité d'achat de l'objet doit être un nombre entier")
        .min(1, "La quantité d'achat doit être d'au moins un objet")
        .max(UINT32_MAX, "La quantité dépasse la limite autorisée")
}).strict();
