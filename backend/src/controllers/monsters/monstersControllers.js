// Importation des services liés à la gestion des monstres.
import * as monstersService from "../../services/monsters/monstersServices.js";

// Importation de l'utilitaire de standardisation des réponses HTTP en cas de succès.
import { successResponse } from "../../utils/apiResponse.js";

// GET /monsters
export const getAllMonsters = async (req, res) => {

    const monsters = await monstersService.getAllMonsters();

    return successResponse(res, "Tous les monstres ont été récupérés avec succès", monsters);
};

// GET /monsters/admin
export const getAllMonstersForAdmin = async (req, res) => {

    const monsters = await monstersService.getAllMonstersForAdmin();

    return successResponse(res, "Tous les monstres ont été récupérés avec succès", monsters);
};

// GET /monsters/:id
export const getMonsterById = async (req, res) => {

    const monster = await monstersService.getMonsterById(req.params.id);

    return successResponse(res, "Le monstre a été récupéré avec succès", monster);
};

// GET /monsters/admin/:id
export const getMonsterByIdForAdmin = async (req, res) => {

    const monster = await monstersService.getMonsterByIdForAdmin(req.params.id);

    return successResponse(res, "Le monstre a été récupéré avec succès", monster);
};

// GET /monsters/:id/loots
export const getMonsterLoots = async (req, res) => {

    const loots = await monstersService.getMonsterLoots(req.params.id);

    return successResponse(res, "Les butins du monstre ont été récupérés avec succès", loots);
};

// GET /monsters/admin/:id/loots
export const getMonsterLootsForAdmin = async (req, res) => {

    const loots = await monstersService.getMonsterLootsForAdmin(req.params.id);

    return successResponse(res, "Les butins du monstre ont été récupérés avec succès", loots);
};

// POST /monsters/:id/loots
export const addMonsterLoots = async (req, res) => {

    const associations = await monstersService.addMonsterLoots(req.params.id, req.body.loots);

    return successResponse(res, "Les butins ont été ajoutés au monstre avec succès", associations, 201);
};

// PATCH /monsters/:id/loots/:lootId
export const updateMonsterLoot = async (req, res) => {

    await monstersService.updateMonsterLoot(req.params.id, req.params.lootId, req.body);

    return successResponse(res, "L’association du butin a été mise à jour avec succès", null);
};

// DELETE /monsters/:id/loots/:lootId
export const deleteMonsterLoot = async (req, res) => {

    const result = await monstersService.deleteMonsterLoot(req.params.id, req.params.lootId);

    const messages = ["Le butin a été retiré du monstre avec succès."];

    if (result.monsterDeactivated) {
        messages.push("Comme il n’a plus de butin, le monstre a été rendu indisponible.");
    }

    if (result.deactivatedDungeons > 0) {
        messages.push(
            `${result.deactivatedDungeons} donjon${result.deactivatedDungeons > 1 ? 's' : ''} sans autre monstre disponible ${result.deactivatedDungeons > 1 ? 'ont été désactivés' : 'a été désactivé'}.`
        );
    }
    
    return successResponse(res, messages.join(' '), result);
};

// POST /monsters
export const createMonster = async (req, res) => {

    const monster = await monstersService.createMonster(req.body, req.file);

    return successResponse(res, "Le monstre a été créé avec succès", monster, 201);
};

// PATCH /monsters/:id
export const updateMonster = async (req, res) => {

    const { monster, imageUnchanged, previousImageCleanupFailed, deactivatedDungeons } = await monstersService.updateMonster(req.params.id, req.body, req.file);

    const messages = [previousImageCleanupFailed
        ? "Le monstre a été mis à jour, mais l'ancienne image n'a pas pu être supprimée du serveur."
        : (imageUnchanged ? "Le monstre a été mis à jour. L'image étant identique, elle a été conservée." : "Le monstre a été mis à jour avec succès")];

    if (deactivatedDungeons > 0) {
        messages.push(
            `${deactivatedDungeons} donjon${deactivatedDungeons > 1 ? 's' : ''} sans autre monstre disponible ${deactivatedDungeons > 1 ? 'ont été désactivés' : 'a été désactivé'}.`
        );
    }

    return successResponse(res, messages.join(' '), monster);
};

// DELETE /monsters/:id
export const deleteMonster = async (req, res) => {

    const { imageCleanupFailed, deactivatedDungeons } = await monstersService.deleteMonster(req.params.id);

    const messages = ["Le monstre a été supprimé définitivement."];

    if (deactivatedDungeons > 0) {
        messages.push(
            `${deactivatedDungeons} donjon${deactivatedDungeons > 1 ? 's' : ''} sans autre monstre disponible ${deactivatedDungeons > 1 ? 'ont été désactivés' : 'a été désactivé'}.`
        );
    }

    if (imageCleanupFailed) {
        messages.push("L'image du monstre n'a toutefois pas pu être supprimée du serveur.");
    }

    return successResponse(res, messages.join(' '), { deactivatedDungeons });
};
