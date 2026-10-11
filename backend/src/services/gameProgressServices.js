import * as gameProgressRepository from "../repositories/gameProgressRepository.js";
import { createHttpError } from "../utils/errors.js";

export const getGameProgress = async (userId) => {
    const progress = await gameProgressRepository.findByUserId(userId);
    if (!progress) throw createHttpError(404, "Progression de jeu introuvable");
    return progress;
};

export const markIntroductionSeen = async (userId) => {
    const updated = await gameProgressRepository.markIntroductionSeen(userId);
    if (!updated) {
        const progress = await gameProgressRepository.findByUserId(userId);
        if (!progress) throw createHttpError(404, "Progression de jeu introuvable");
    }
    return getGameProgress(userId);
};
