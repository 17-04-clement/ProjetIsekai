import express from "express";

import * as lootsController from "../controllers/lootsControllers.js";

import authMiddleware from "../middleware/auth.js";
import adminMiddleware from "../middleware/admin.js";
import uploadLootImage from "../middleware/uploadLootImage.js";
import { validate } from "../middleware/validate.js";

import { createLootSchema, lootIdSchema, updateLootSchema } from "../validators/lootsSchema.js";

const router = express.Router();

router.use(authMiddleware);

// GET /loots
router.get("/", lootsController.getAllLoots);

// GET /loots/:id
router.get("/:id", validate(lootIdSchema, "params"), lootsController.getLootById);

router.use(adminMiddleware);

// POST /loots
router.post(
    "/",
    uploadLootImage.single("image"),
    validate(createLootSchema),
    lootsController.createLoot
);

// PATCH /loots/:id
router.patch(
    "/:id",
    validate(lootIdSchema, "params"),
    uploadLootImage.single("image"),
    validate(updateLootSchema),
    lootsController.updateLoot
);

// DELETE /loots/:id
router.delete("/:id", validate(lootIdSchema, "params"), lootsController.deleteLoot);

export default router;
