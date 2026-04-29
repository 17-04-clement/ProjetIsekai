const express = require("express");
const router = express.Router();

const userController = require("../controllers/userControllers");

// GET /users/
router.get("/", userController.getAllUsers);

// GET /users/:id
router.get("/:id", userController.getUserByID);

// POST /users/
router.post("/", userController.createUser);

// POST /users/login
router.post("/login", userController.loginUser);

// PUT /users/:id
router.put("/:id", userController.updateUser);

// DELETE /users/:id
router.delete("/:id", userController.deleteUser);

module.exports = router;