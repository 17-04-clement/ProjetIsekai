import express from "express";

const router = express.Router();

import * as userController from "../controllers/userControllers.js";

import authMiddleware from "../middleware/auth.js";
import ownerMiddleware from "../middleware/owner.js";
import { validate } from "../middleware/validate.js";

import { createUserSchema, loginSchema, updateUserSchema, userIdSchema } from "../validators/userSchemas.js";

// GET /users/:id
router.get("/:id", authMiddleware, validate(userIdSchema, "params"), ownerMiddleware, userController.getUserByID);

// POST /users/
router.post("/", validate(createUserSchema), userController.createUser);

// POST /users/login
router.post("/login", validate(loginSchema), userController.loginUser);

// PUT /users/:id
router.put("/:id", authMiddleware, validate(userIdSchema, "params"), ownerMiddleware, validate(updateUserSchema), userController.updateUser);

// DELETE /users/:id
router.delete("/:id", authMiddleware, validate(userIdSchema, "params"), ownerMiddleware, userController.deleteUser);

export default router;
