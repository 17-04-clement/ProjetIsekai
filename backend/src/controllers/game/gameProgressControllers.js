// Importation des services liés à la gestion du jeu.
import * as gameProgressService from "../../services/game/gameProgressServices.js";

// Importation de l'utilitaire de standardisation des réponses HTTP en cas de succès.
import { successResponse } from "../../utils/apiResponse.js";

// GET /game-progress
export const getGameProgress = async (req, res) => {

    const progress = await gameProgressService.getGameProgress(req.user.userId);

    return successResponse(res, "Progression récupérée avec succès", progress);
};

// PATCH /game-progress/intro-seen
export const markIntroductionSeen = async (req, res) => {

    const progress = await gameProgressService.markIntroductionSeen(req.user.userId);

    return successResponse(res, "Introduction de l’aventure enregistrée", progress);
};
