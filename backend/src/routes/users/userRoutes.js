// Importation d'Express pour la création des routes.
import express from "express";

// Création du routeur des utilisateurs.
const router = express.Router();

// Importation des contrôleurs liés à la gestion des utilisateurs.
import * as userController from "../../controllers/users/userControllers.js";

// Importation des middlewares d'authentification et d'administration.
import authMiddleware from "../../middleware/auth.js";
import adminMiddleware from "../../middleware/admin.js";

// Importation du middleware de validation des données.
import { validate } from "../../middleware/validate.js";

// Importation des schémas de validation des données utilisateurs.
import {
    createUserSchema,
    loginSchema,
    updateUserRoleSchema,
    updateUserSchema,
    userIdSchema 
} from "../../validators/users/userSchemas.js";

// POST /users/
router.post(
    "/", // Route de création d'un utilisateur.
    validate(createUserSchema),
    userController.createUser
);

// POST /users/login
router.post(
    "/login", // Route de connexion d'un utilisateur.
    validate(loginSchema),
    userController.loginUser
);

// Protection des routes suivantes : authentification obligatoire et droits administrateur.
router.use(authMiddleware, adminMiddleware);

// GET /users
router.get(
    "/", // Route de récupération de tous les utilisateurs.
    userController.getAllUsers
);

// GET /users/:id
router.get(
    "/:id", // Route de récupération d'un utilisateur par son identifiant.
    validate(userIdSchema, "params"),
    userController.getUserByID
);

// PUT /users/:id
router.put(
    "/:id", // Route de modification des informations d'un utilisateur.
    validate(userIdSchema, "params"),
    validate(updateUserSchema),
    userController.updateUser
);

// PATCH /users/update-role/:id
router.patch(
    "/update-role/:id", // Route de modification du rôle d'un utilisateur.
    validate(userIdSchema, "params"),
    validate(updateUserRoleSchema),
    userController.updateUserRole
);

// DELETE /users/:id
router.delete(
    "/:id", // Route de suppression d'un utilisateur.
    validate(userIdSchema, "params"),
    userController.deleteUser
);

// Exportation du routeur des utilisateurs.
export default router;
