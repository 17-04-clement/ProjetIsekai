import express from "express";

import * as gameProgressController from "../controllers/gameProgressControllers.js";

import authMiddleware from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

import { markIntroductionSeenSchema } from "../validators/gameProgressSchema.js";

const router = express.Router();

router.use(authMiddleware);

// GET /game-progress
router.get("/", gameProgressController.getGameProgress);

// PATCH /game-progress/intro-seen
router.patch("/intro-seen", validate(markIntroductionSeenSchema), gameProgressController.markIntroductionSeen);

export default router;
