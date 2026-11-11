import express from "express";

import * as dungeonsController from "../controllers/dungeonsControllers.js";

import authMiddleware from "../middleware/auth.js";
import adminMiddleware from "../middleware/admin.js";
import uploadDungeonImage from "../middleware/uploadDungeonImage.js";
import { validate } from "../middleware/validate.js";

import {
    addDungeonMonsterSchema,
    createDungeonSchema,
    dungeonMonsterPositionSchema,
    dungeonIdSchema,
    updateDungeonSchema,
    updateDungeonMonsterPositionSchema
} from "../validators/dungeonsSchema.js";

const router = express.Router();

router.use(authMiddleware);

// GET /dungeons
router.get("/", dungeonsController.getAllDungeons);

// GET /dungeons/admin
router.get("/admin", adminMiddleware, dungeonsController.getAllDungeonsForAdmin);

// GET /dungeons/admin/:id
router.get("/admin/:id", adminMiddleware, validate(dungeonIdSchema, "params"), dungeonsController.getDungeonByIdForAdmin);

// GET /dungeons/admin/:id/monsters
router.get(
    "/admin/:id/monsters",
    adminMiddleware,
    validate(dungeonIdSchema, "params"),
    dungeonsController.getAdminDungeonMonsters
);

// GET /dungeons/:id
router.get("/:id", validate(dungeonIdSchema, "params"), dungeonsController.getDungeonById);

// GET /dungeons/:id/monsters
router.get("/:id/monsters", validate(dungeonIdSchema, "params"), dungeonsController.getDungeonMonsters);

router.use(adminMiddleware);

// POST /dungeons
router.post(
    "/",
    uploadDungeonImage.single("image"),
    validate(createDungeonSchema),
    dungeonsController.createDungeon
);

// POST /dungeons/:id/monsters
router.post(
    "/:id/monsters",
    validate(dungeonIdSchema, "params"),
    validate(addDungeonMonsterSchema),
    dungeonsController.addDungeonMonster
);

// DELETE /dungeons/:id/monsters/:position
router.delete(
    "/:id/monsters/:position",
    validate(dungeonMonsterPositionSchema, "params"),
    dungeonsController.deleteDungeonMonster
);

// PATCH /dungeons/:id/monsters/:position
router.patch(
    "/:id/monsters/:position",
    validate(dungeonMonsterPositionSchema, "params"),
    validate(updateDungeonMonsterPositionSchema),
    dungeonsController.updateDungeonMonsterPosition
);

// PATCH /dungeons/:id
router.patch(
    "/:id",
    validate(dungeonIdSchema, "params"),
    uploadDungeonImage.single("image"),
    validate(updateDungeonSchema),
    dungeonsController.updateDungeon
);

// DELETE /dungeons/:id (suppression définitive, y compris les historiques liés)
router.delete("/:id", validate(dungeonIdSchema, "params"), dungeonsController.permanentlyDeleteDungeon);

export default router;
