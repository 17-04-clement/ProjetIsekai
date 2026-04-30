const express = require("express");
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());

// middleware de l'authentification
const authMiddleware = require("./middleware/auth");

// routes
const userRoutes = require("./routes/userRoutes");
const meRoutes = require("./routes/profileRoutes");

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
    res.redirect('/');
});

module.exports = app;