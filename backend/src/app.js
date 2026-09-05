import express from "express";
const app = express();
import cors from 'cors';
import { frontendUrl } from './config/env.js';
import errorHandler from './middleware/errorHandler.js';

import loggerMiddleware from "./middleware/logger.js";

app.use(cors({ origin: frontendUrl }));
app.use(express.json());

app.use(loggerMiddleware); // Pour afficher la requête que le serveur reçoit (GET, POST, PUT, DELETE)

// routes
import userRoutes from "./routes/userRoutes.js";
import meRoutes from "./routes/profileRoutes.js";

app.use("/users", userRoutes);
app.use("/me", meRoutes); // Route protégé (Route du profile de l'utilisateur connecté au site...)

// route home
app.get("/", (req, res) => {

    res.json({

        status: "API en ligne",
        message: "Utilise /users pour récupérer la liste des utilisateurs"

    });
});

app.all('/*splat', (req, res) => {

    res.status(404).json({
        error: "Route introuvable"
    });

});

app.use(errorHandler);

export default app;
