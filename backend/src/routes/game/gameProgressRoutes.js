// Importation d'Express pour la création des routes.
import express from "express";

// Création du routeur de gestion du jeu (progression de l'utilisateur, introduction du jeu).
const router = express.Router();

// Importation des contrôleurs liés à la gestion du jeu.
import * as gameProgressController from "../../controllers/game/gameProgressControllers.js";
import dungeonCombatRoutes from "./dungeonCombatRoutes.js";

// Importation du middleware d'authentification.
import authMiddleware from "../../middleware/auth.js";

// Importation du middleware de validation des données.
import { validate } from "../../middleware/validate.js";

// Importation du schéma de validation de l'introduction du jeu.
import {
    markIntroductionSeenSchema
} from "../../validators/game/gameProgressSchema.js";

// Protection des routes suivantes : authentification obligatoire.
router.use(authMiddleware);

// GET /game-progress
router.get(
    "/", // Route de récupération de la progression du jeu de l'utilisateur.
    gameProgressController.getGameProgress
);

// PATCH /game-progress/intro-seen
router.patch(
    "/intro-seen", // Route de modification de l'introduction du jeu, vu ou non par l'utilisateur.
    validate(markIntroductionSeenSchema),
    gameProgressController.markIntroductionSeen
);

// Routes du combat imbriquées sous /game-progress et protégées par authMiddleware.
router.use("/dungeons/:id/combat", dungeonCombatRoutes);

// Exportation du routeur de gestion de la progression du jeu.
export default router;
