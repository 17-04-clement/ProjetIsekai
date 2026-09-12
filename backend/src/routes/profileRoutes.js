import express from "express";

const router = express.Router();

import * as profileController from "../controllers/profileControllers.js";

import authMiddleware from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

import { changePasswordSchema, deleteProfileSchema, updateProfileSchema } from "../validators/userSchemas.js";

// Toutes les routes de ce fichier nécessitent une authentification (token JWT valide)
router.use(authMiddleware);

// GET /me/
router.get("/", profileController.getProfile);

// PATCH /me/update
router.patch("/update", validate(updateProfileSchema), profileController.updateProfile);

// PATCH /me/password
router.patch("/password", validate(changePasswordSchema), profileController.changePassword);

// DELETE /me/delete
router.delete("/delete", validate(deleteProfileSchema), profileController.deleteProfile);

export default router;
