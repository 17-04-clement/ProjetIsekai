// Importation du service de gestion des combats de donjon.
import * as dungeonCombatService from "../../services/game/dungeonCombatServices.js";

// Importation de l'utilitaire de standardisation des réponses HTTP en cas de succès.
import { successResponse } from "../../utils/apiResponse.js";

// POST /game-progress/dungeons/:id/combat
export const startDungeonCombat = async (req, res, next) => {

    try {
        const combat = await dungeonCombatService.startDungeonCombat(req.user.userId, req.params.id);
        return successResponse(res, "Combat chargé avec succès", combat);

    } catch (error) {
        next(error);
    };
};

// POST /game-progress/dungeons/:id/combat/actions
export const performDungeonCombatAction = async (req, res, next) => {

    try {
        const { action, turn } = req.body;
        const combat = await dungeonCombatService.performDungeonCombatAction(
            req.user.userId,
            req.params.id,
            action,
            turn
        );
        return successResponse(res, "Action de combat effectuée", combat);

    } catch (error) {
        next(error);
    };
};
