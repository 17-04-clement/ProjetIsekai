import * as userService from "../services/userServices.js";

import { successResponse } from "../utils/apiResponse.js";

// GET /users
export const getAllUsers = async (req, res) => {
    return successResponse(res, "Utilisateurs récupérés avec succès", await userService.getAllUsers());
};

// GET /users/:id
export const getUserByID = async (req, res) => {
    return successResponse(res, "Utilisateur récupéré avec succès", await userService.getUserByID(req.params.id));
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
}

// PATCH /users/update-role/:id
export const updateUserRole = async (req, res) => {
    await userService.updateUserRole(req.params.id, req.body);
    return successResponse(res, "Rôle utilisateur mis à jour avec succès");
}

//DELETE /users/:id
export const deleteUser = async (req, res) => {
    await userService.deleteUser(req.params.id);
    return successResponse(res, "Utilisateur supprimé !");
}
