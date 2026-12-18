// Importation d'Express pour la création des routes.
import express from "express";

// Le routeur hérite du paramètre :id défini sur sa route de montage.
const router = express.Router({ mergeParams: true });

// Importation du contrôleur et des validateurs du combat.
import * as dungeonCombatController from "../../controllers/game/dungeonCombatControllers.js";

// Importation du middleware de validation des données.
import { validate } from "../../middleware/validate.js";

// Importation du schéma de validation du combat du donjon en cours dans le jeu.
import {
    dungeonCombatParamsSchema,
    dungeonCombatActionSchema
} from "../../validators/game/gameProgressSchema.js";

// POST /game-progress/dungeons/:id/combat
router.post(
    "/",
    validate(dungeonCombatParamsSchema, "params"),
    dungeonCombatController.startDungeonCombat
);

// POST /game-progress/dungeons/:id/combat/actions
router.post(
    "/actions",
    validate(dungeonCombatParamsSchema, "params"),
    validate(dungeonCombatActionSchema),
    dungeonCombatController.performDungeonCombatAction
);

// Exportation du routeur de gestion du combat en cours du joueur.
export default router;
