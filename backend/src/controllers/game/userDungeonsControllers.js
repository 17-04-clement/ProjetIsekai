// Importation des services liés à la gestion du jeu.
import * as userDungeonsServices from "../../services/game/userDungeonsServices.js";

// Importation de l'utilitaire de standardisation des réponses HTTP en cas de succès.
import { successResponse } from "../../utils/apiResponse.js";

// GET ALL /me/user-dungeons
export const getUserDungeonsStats = async (req, res) => {

    const userDungeonsStats = await userDungeonsServices.getUserDungeonsStats(req.user.userId);

    return successResponse(res, "Statistiques des donjons joués par le joueur récupérées avec succès", userDungeonsStats);
};

// GET by dungeonId /me/user-dungeons/:dungeonId
export const getUserDungeonStatsByDungeonId = async (req, res) => {

    const userDungeonStats = await userDungeonsServices.getUserDungeonStatsByDungeonId(req.user.userId, req.params.dungeonId);

    return successResponse(res, "Statistiques du donjon joué par le joueur récupérée avec succès", userDungeonStats);
};
