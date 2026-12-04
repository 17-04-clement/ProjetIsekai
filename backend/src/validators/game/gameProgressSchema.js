// Importation de Zod pour la validation des schémas
import { z } from "zod";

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
