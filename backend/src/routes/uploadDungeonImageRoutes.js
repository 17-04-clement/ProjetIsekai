import express from "express";

const router = express.Router();

import * as uploadImageDungeonController from "../controllers/uploadImageDungeonController.js";

import authMiddleware from "../middleware/auth.js";
import adminMiddleware from "../middleware/admin.js";
import uploadDungeonImage from "../middleware/uploadDungeonImage.js";

// Routes d'administration
router.use(authMiddleware, adminMiddleware);

// POST /upload/
router.post(
    "/",
    uploadDungeonImage.single("image"),
    (req, res, next) => uploadImageDungeonController.upload(req, res, next)
);

export default router;
