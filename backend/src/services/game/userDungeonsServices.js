// Importation du repository liés à la gestion du jeu.
import * as userDungeonsRepository from "../../repositories/game/userDungeonsRepository.js";

// GET ALL /me/user-dungeons
export const getUserDungeonsStats = async (userId) => {

    const userDungeonsStats = await userDungeonsRepository.findUserDungeonStats(userId);

    return userDungeonsStats;
};

// GET by dungeonId /me/user-dungeons/:dungeonId
export const getUserDungeonStatsByDungeonId = async (userId, dungeonId) => {

    return userDungeonsRepository.findUserDungeonStatsByDungeonId(userId, dungeonId);
};
