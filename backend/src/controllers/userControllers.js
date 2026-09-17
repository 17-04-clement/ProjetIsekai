import * as userService from "../services/userServices.js";

// GET /users
export const getAllUsers = async (req, res) => {
    res.json(await userService.getAllUsers());
};

// GET /users/:id
export const getUserByID = async (req, res) => {
    res.json(await userService.getUserByID(req.params.id));
};

// POST /users
export const createUser = async (req, res) => {
    const token = await userService.createUser(req.body);
    res.status(201).json({ message: "Utilisateur créé avec succès", token });
};

// PUT /users/:id
export const updateUser = async (req, res) => {
    await userService.updateUser(req.params.id, req.body);
    res.json({ message: "Utilisateur mis à jour avec succès"});
};

// POST /login
export const loginUser = async (req, res) => {
    const token = await userService.loginUser(req.body);
    res.json({ message: "Connexion réussie", token });
}

// PATCH /users/update-role/:id
export const updateUserRole = async (req, res) => {
    await userService.updateUserRole(req.params.id, req.body);
    res.json({ message: "Rôle utilisateur mis à jour avec succès"});
}

//DELETE /users/:id
export const deleteUser = async (req, res) => {
    await userService.deleteUser(req.params.id);
    res.json({ message: "Utilisateur supprimé !"});
}
