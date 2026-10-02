import express from "express";

const router = express.Router();

import * as passwordController from "../controllers/passwordControllers.js";

import { validate } from "../middleware/validate.js";

import { resetPasswordSchema } from "../validators/passwordSchemas.js";

// POST /forgot-password
router.post("/forgot-password", passwordController.forgotPassword);

// POST /password/reset-password
router.post("/reset-password", validate(resetPasswordSchema), passwordController.resetPassword);

export default router;
