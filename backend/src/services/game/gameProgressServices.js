// Importation de la fonction de création des erreurs HTTP.
import { createHttpError } from "../../utils/errors.js";

// Importation du repository liés à la gestion du jeu.
import * as gameProgressRepository from "../../repositories/game/gameProgressRepository.js";

// GET /game-progress
export const getGameProgress = async (userId) => {

    const userProgress = await gameProgressRepository.findByUserId(userId);

    if (!userProgress) {
        throw createHttpError(404, "Progression de jeu introuvable");
    }

    return userProgress;
};

// PATCH /game-progress/intro-seen
export const markIntroductionSeen = async (userId) => {

    const updated = await gameProgressRepository.markIntroductionSeen(userId);

    if (!updated) {

        const progress = await gameProgressRepository.findByUserId(userId);

        if (!progress) {
            throw createHttpError(404, "Progression de jeu introuvable");
        }
    }

    return getGameProgress(userId);
};
