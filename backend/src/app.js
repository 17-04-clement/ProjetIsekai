import express from "express";
import cors from 'cors';

import path from "node:path";
import { fileURLToPath } from "node:url";

import errorHandler from './middleware/errorHandler.js';
import loggerMiddleware from "./middleware/logger.js";

import { errorResponse, successResponse } from "./utils/apiResponse.js";

import { frontendUrl } from './config/env.js';

const app = express();

const currentFile = fileURLToPath(import.meta.url);
const currentDir = path.dirname(currentFile);

// Dossier backend/uploads/images/dungeons
const dungeonsFolder = path.resolve(
    currentDir,
    "../uploads/images/dungeons"
);

// Exposition publique des images
app.use(
    "/images/dungeons",
    express.static(dungeonsFolder)
);

app.use(cors({ origin: frontendUrl }));
app.use(express.json());

app.use(loggerMiddleware); // Pour afficher la requête que le serveur reçoit (GET, POST, PUT, DELETE)

// routes
import userRoutes from "./routes/userRoutes.js";
import meRoutes from "./routes/profileRoutes.js";
import passwordRoutes from "./routes/passwordRoutes.js";
import gameProgressRoutes from "./routes/gameProgressRoutes.js";
import dungeonsRoutes from "./routes/dungeonsRoutes.js";
import uploadDungeonImageRoutes from "./routes/uploadDungeonImageRoutes.js";

app.use("/users", userRoutes);
app.use("/me", meRoutes); // Route protégé (Route du profile de l'utilisateur connecté au site...)
app.use("/password", passwordRoutes);
app.use("/game-progress", gameProgressRoutes);
app.use("/dungeons", dungeonsRoutes);
// Route d'upload
app.use("/api/v1/upload", uploadDungeonImageRoutes);

// route home
app.get("/", (req, res) => {
    return successResponse(
        res,
        "API ProjetIsekai opérationnelle",
        { status: "API en ligne" }
    );
});

app.all('/*splat', (req, res) => {
    return errorResponse(res, 404, "Route introuvable");
});

app.use(errorHandler);

export default app;
