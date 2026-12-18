// Importation d'Express pour la création des routes.
import express from "express";

// Le routeur hérite du paramètre :id défini sur sa route de montage.
const router = express.Router({ mergeParams: true });

// Importation du contrôleur et du validateur de l'identifiant du donjon.
import * as userDungeonsControllers from "../../controllers/game/userDungeonsControllers.js";

// Importation des middlewares d'authentification, d'administration et upload des images des butins.
import authMiddleware from "../../middleware/auth.js";

// Importation du middleware de validation des données.
import { validate } from "../../middleware/validate.js";

// Importation du schéma de validation de l'introduction du jeu.
import { userDungeonParamsSchema } from "../../validators/game/gameProgressSchema.js";

// Protection des route suivantes : authentification obligatoire.
router.use(authMiddleware);

// GET ALL /user-dungeons
router.get(
    "/", // Route de récupération de toutes les statistiques des donjons du joueur.
    userDungeonsControllers.getUserDungeonsStats
);

// GET /user-dungeons/:dungeonId
router.get(
    "/:dungeonId", // Une absence de statistiques est renvoyée avec data: null.
    validate(userDungeonParamsSchema, "params"),
    userDungeonsControllers.getUserDungeonStatsByDungeonId
);

// Exportation du routeur de gestion du combat en cours du joueur.
export default router;
