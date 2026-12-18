// Importation du framework Express pour créer et gérer le serveur backend.
import express from "express";

// Importation de CORS pour autoriser les échanges de requêtes entre différentes origines (frontend et backend).
import cors from 'cors';

// Importation du module path de Node.js pour manipuler et construire des chemins de fichiers.
import path from "node:path";

// Importation de fileURLToPath pour convertir une URL de fichier en chemin de fichier classique.
import { fileURLToPath } from "node:url";

// Importations des middlewares personnalisés pour gérer les erreurs de l'application et enregistrer les informations relatives aux requêtes HTTP (journalisation).
import errorHandler from './middleware/errorHandler.js';
import loggerMiddleware from "./middleware/logger.js";

// Importation des fonctions permettant de formater les réponses de l'API : errorResponse pour les réponses d'erreur et successResponse pour les réponses réussies.
import { errorResponse, successResponse } from "./utils/apiResponse.js";

// Importation de l'URL du frontend depuis le fichier de configuration des variables d'environnement.
import { frontendUrl } from './config/env.js';

// Initialisation de l'application Express qui représente le serveur backend.
const app = express();

// Récupération du chemin absolu du fichier actuel à partir de son URL.
const currentFile = fileURLToPath(import.meta.url);

// Récupération du chemin du dossier dans lequel se trouve le fichier actuel.
const currentDir = path.dirname(currentFile);

// Définition des chemins absolus vers les dossiers contenant les images téléversées :

// Chemin vers le dossier contenant les images des donjons.
const dungeonsFolder = path.resolve(
    currentDir,
    "../uploads/images/dungeons"
);

// Chemin vers le dossier contenant les images des monstres.
const monstersFolder = path.resolve(
    currentDir,
    "../uploads/images/monsters"
);

// Chemin vers le dossier contenant les images des butins.
const itemsFolder = path.resolve(
    currentDir,
    "../uploads/images/items"
);

// Mise à disposition des images via des routes publiques, express.static permet au frontend d'accéder directement aux fichiers images.
app.use("/images/dungeons", express.static(dungeonsFolder)); // Exposition des images des donjons via l'URL /images/dungeons.
app.use("/images/monsters", express.static(monstersFolder)); // Exposition des images des monstres via l'URL /images/monsters.
app.use("/images/items", express.static(itemsFolder)); // Exposition des images des butins via l'URL /images/items.

// Configuration de CORS pour autoriser les requêtes provenant uniquement de l'URL du frontend.
app.use(cors({ origin: frontendUrl }));

// Activation du middleware express.json() pour permettre au serveur de recevoir et de traiter les données envoyées au format JSON dans les requêtes HTTP.
app.use(express.json());

// Activation du middleware de journalisation pour enregistrer les requêtes HTTP reçues par le serveur (GET, POST, PUT, DELETE, etc.).
app.use(loggerMiddleware);

// Importation des différents fichiers de routes de l'application.
import userRoutes from "./routes/users/userRoutes.js"; // Routes permettant de gérer les utilisateurs (inscription, connexion, etc.).
import meRoutes from "./routes/profile/profileRoutes.js"; // Routes permettant de gérer le profil de l'utilisateur actuellement connecté.
import passwordRoutes from "./routes/passwords/passwordRoutes.js"; // Routes permettant de gérer les mots de passe des utilisateurs.
import gameProgressRoutes from "./routes/game/gameProgressRoutes.js"; // Routes permettant de gérer la progression du joueur dans le jeu.
import dungeonsRoutes from "./routes/dungeons/dungeonsRoutes.js"; // Routes permettant de gérer les donjons.
import monstersRoutes from "./routes/monsters/monstersRoutes.js"; // Routes permettant de gérer les monstres.
import itemsRoutes from "./routes/items/itemsRoutes.js"; // Routes permettant de gérer les objets (butin des monstres, armes, potions, etc.).
import gameShopRoutes from "./routes/game/gameShopRoutes.js" // Routes permettant de gérer l'inventaire du magasin du jeu.

// Enregistrement des différentes routes dans l'application Express.
app.use("/users", userRoutes); // Toutes les routes commençant par /users seront gérées par userRoutes.
app.use("/me", meRoutes); // Toutes les routes commençant par /me seront gérées par meRoutes.
app.use("/password", passwordRoutes); // Toutes les routes commençant par /password seront gérées par passwordRoutes.
app.use("/game-progress", gameProgressRoutes); // Toutes les routes commençant par /game-progress seront gérées par gameProgressRoutes.
app.use("/dungeons", dungeonsRoutes); // Toutes les routes commençant par /dungeons seront gérées par dungeonsRoutes
app.use("/monsters", monstersRoutes); // Toutes les routes commençant par /monsters seront gérées par monstersRoutes.
app.use("/items", itemsRoutes); // Toutes les routes commençant par /items seront gérées par itemsRoutes.
app.use("/shop-inventory", gameShopRoutes); // Toutes les routes commençant par /shop-inventory seront gérées par gameShopRoutes.

// Définition de la route d'accueil de l'API (Cette route est accessible via une requête HTTP GET sur la racine du serveur (/)).
app.get("/", (req, res) => {
    return successResponse(res, "API ProjetIsekai opérationnelle", { status: "API en ligne" });
});

// Définition d'une route de secours pour intercepter toutes les requêtes qui ne correspondent à aucune route définie précédemment.
app.all('/*splat', (req, res) => {
    return errorResponse(res, 404, "Route introuvable");
});

// Enregistrement du middleware global de gestion des erreurs.
app.use(errorHandler);

// Exportation de l'application Express afin de pouvoir l'utiliser dans le fichier `server.js` notamment pour démarrer le serveur.
export default app;
