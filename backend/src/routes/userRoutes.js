import express from "express";

const router = express.Router();

import * as userController from "../controllers/userControllers.js";

import authMiddleware from "../middleware/auth.js";
import adminMiddleware from "../middleware/admin.js";
import { validate } from "../middleware/validate.js";

import { createUserSchema, loginSchema, updateUserSchema, userIdSchema } from "../validators/userSchemas.js";

// POST /users/
router.post("/", validate(createUserSchema), userController.createUser);

// POST /users/login
router.post("/login", validate(loginSchema), userController.loginUser);

// Routes d'administration
router.use(authMiddleware, adminMiddleware);

// GET /users
router.get("/", userController.getAllUsers);

// GET /users/:id
router.get("/:id", validate(userIdSchema, "params"), userController.getUserByID);

// PUT /users/:id
router.put("/:id", validate(userIdSchema, "params"), validate(updateUserSchema), userController.updateUser);

// PATCH /users/update-role/:id
router.patch('/update-role/:id', userController.updateUserRole);

// DELETE /users/:id
router.delete("/:id", validate(userIdSchema, "params"), userController.deleteUser);

export default router;
