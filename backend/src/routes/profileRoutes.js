import express from "express";

const router = express.Router();

import * as profileController from "../controllers/profileControllers.js";

import authMiddleware from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

import { deleteProfileSchema, updateProfileSchema } from "../validators/userSchemas.js";

// GET /me/
router.get("/", authMiddleware, profileController.getProfile);

// PATCH /me/udpate
router.patch("/update", authMiddleware, validate(updateProfileSchema), profileController.updateProfile);

// DELETE /me/delete
router.delete("/delete", authMiddleware, validate(deleteProfileSchema), profileController.deleteProfile);

export default router;
