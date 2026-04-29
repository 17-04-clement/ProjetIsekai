const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth");
const profileController = require("../controllers/profileControllers");

// GET /me/
router.get("/", authMiddleware, profileController.getProfile);

// PUT /me/udpate
router.put("/update", authMiddleware, profileController.updateProfile);

// DELETE /me/delete
router.delete("/delete", authMiddleware, profileController.deleteProfile);

module.exports = router;