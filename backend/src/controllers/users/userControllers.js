// Importation des services liés à la gestion des utilisateurs.
import * as userService from "../../services/users/userServices.js";

// Importation de l'utilitaire de standardisation des réponses HTTP en cas de succès.
import { successResponse } from "../../utils/apiResponse.js";

// GET /users
export const getAllUsers = async (req, res) => {

    const users =  await userService.getAllUsers();

    return successResponse(res, "Utilisateurs récupérés avec succès", users);
};

// GET /users/:id
export const getUserByID = async (req, res) => {

    const user = await userService.getUserByID(req.params.id);

    return successResponse(res, "Utilisateur récupéré avec succès", user);
};

// POST /users
export const createUser = async (req, res) => {

    const token = await userService.createUser(req.body);

    return successResponse(res, "Utilisateur créé avec succès", { token }, 201);
};

// PUT /users/:id
export const updateUser = async (req, res) => {

    await userService.updateUser(req.params.id, req.body);

    return successResponse(res, "Utilisateur mis à jour avec succès");
};

// POST /login
export const loginUser = async (req, res) => {

    const token = await userService.loginUser(req.body);

    return successResponse(res, "Connexion réussie", { token });
};

// PATCH /users/update-role/:id
export const updateUserRole = async (req, res) => {

    await userService.updateUserRole(req.params.id, req.body);

    return successResponse(res, "Rôle utilisateur mis à jour avec succès");
};

//DELETE /users/:id
export const deleteUser = async (req, res) => {

    await userService.deleteUser(req.params.id);

    return successResponse(res, "Utilisateur supprimé !");
};
