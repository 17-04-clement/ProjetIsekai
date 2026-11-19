// Importation des services liés à la gestion des donjons.
import * as dungeonsService from '../../services/dungeons/dungeonsServices.js';

// Importation de l'utilitaire de standardisation des réponses HTTP en cas de succès.
import { successResponse } from '../../utils/apiResponse.js';

// GET /dungeons
export const getAllDungeons = async (req, res) => {

    const dungeons = await dungeonsService.getAllDungeons();

    return successResponse(res, "Tous les donjons ont été récupérés avec succès", dungeons);
};

// GET /dungeons/admin
export const getAllDungeonsForAdmin = async (req, res) => {

    const dungeons = await dungeonsService.getAllDungeons(true);

    return successResponse(res, "Les donjons actif ont été récupérés avec succès", dungeons);
};

// GET /dungeons/:id
export const getDungeonById = async (req, res) => {

    const dungeon = await dungeonsService.getDungeonById(req.params.id);

    return successResponse(res, "Le donjon à été récupéré avec succès", dungeon);
};

// GET /dungeons/:id/monsters
export const getDungeonMonsters = async (req, res) => {

    const monsters = await dungeonsService.getDungeonMonsters(req.params.id);

    return successResponse(res, "Les monstres du donjon ont été récupérés avec succès", monsters);
};

// GET /dungeons/admin/:id/monsters
export const getAdminDungeonMonsters = async (req, res) => {
    
    const monsters = await dungeonsService.getAdminDungeonMonsters(req.params.id);

    return successResponse(res, "Les monstres du donjon ont été récupérés avec succès", monsters);
};

// POST /dungeons/:id/monsters
export const addDungeonMonster = async (req, res) => {

    const associations = await dungeonsService.addDungeonMonsters(req.params.id, req.body.monster_ids);

    return successResponse(res, "Les monstres ont été ajoutés au donjon avec succès", associations, 201);
};

// DELETE /dungeons/:id/monsters/:position
export const deleteDungeonMonster = async (req, res) => {

    const result = await dungeonsService.deleteDungeonMonster(req.params.id, req.params.position);

    const message = result.dungeonDeactivated
        ? "Le monstre a été retiré du donjon. Comme il ne contient plus de monstre, le donjon a été désactivé."
        : "Le monstre a été retiré du donjon avec succès.";

    return successResponse(res, message, result);
};

// PATCH /dungeons/:id/monsters/:position
export const updateDungeonMonsterPosition = async (req, res) => {

    const result = await dungeonsService.updateDungeonMonsterPosition(req.params.id, req.params.position, req.body.new_position);

    const message = result.unchanged
        ? "Le monstre est déjà à cette position."
        : "La position du monstre a été mise à jour avec succès.";

    return successResponse(res, message, result);
};

// GET /dungeons/admin/:id
export const getDungeonByIdForAdmin = async (req, res) => {

    const dungeon = await dungeonsService.getDungeonById(req.params.id, { includeInactive: true });

    return successResponse(res, "Le donjon a été récupéré avec succès", dungeon);
};

// POST /dungeons
export const createDungeon = async (req, res) => {

    const dungeon = await dungeonsService.createDungeon(req.body, req.file);

    return successResponse(res, "Le donjon a été créé avec succès", dungeon, 201);
};

// PATCH /dungeons/:id
export const updateDungeon = async (req, res) => {

    const { dungeon, imageUnchanged, previousImageCleanupFailed } = await dungeonsService.updateDungeon(req.params.id, req.body, req.file);

    const message = previousImageCleanupFailed
        ? "Le donjon a été mis à jour, mais l'ancienne image n'a pas pu être supprimée du serveur."
        : (imageUnchanged ? "Le donjon a été mis à jour. L'image étant identique, elle a été conservée." : "Le donjon a été mis à jour avec succès");

    return successResponse(res, message, dungeon);
};

// DELETE /dungeons/:id
export const permanentlyDeleteDungeon = async (req, res) => {

    const { imageCleanupFailed } = await dungeonsService.permanentlyDeleteDungeon(req.params.id);

    const message = imageCleanupFailed
        ? "Le donjon a été supprimé, mais son image n'a pas pu être supprimée du serveur."
        : "Le donjon a été supprimé définitivement et les historiques liés ont été effacés.";

    return successResponse(res, message, null);
};
