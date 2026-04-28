const express = require('express'); // inclusion d'express

// Instanciation d'une application express
const app = express();

const db = require("./config/db");

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "API en ligne",
    message: "Utilise /api/users pour récupérer les utilisateurs",
    routes: [
      "/api/users"
    ]
  });
});

// route test API
app.get("/api", (req, res) => {
  res.json({ message: "API OK" });
});

// récupérer des users depuis MySQL
app.get("/api/users", (req, res) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(results);
  });
});

// Configuration de l'application : une première gestion "basique" des requêtes.
app.use((req, res) => {
    // Une fois encore, les requêtes sont pour l'instant toutes traitées de la même manière.
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html;charset=utf-8');
    res.end('Le serveur Express dit <b>bonjour</b>');
    if (!req.url.startsWith('/.well-known') && req.url !== '/favicon.ico') {
        console.log(req.method, req.url);
    }
});

// Exportation de notre application express pour le fichier server.js
module.exports = app;