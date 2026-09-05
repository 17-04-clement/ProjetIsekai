import { port } from './src/config/env.js';

// Définition du n° de port sur lequel le serveur va écouter
import { createServer } from 'http';
import app from './src/app.js'; // inclusion d'Express

// mise en oeuvre : on délègue la gestion des requêtes à Express
const server = createServer(app);

// Démarrage de l'écoute des requêtes sur le port indiqué
server.listen(port, () => {
    console.log(`Le serveur écoute sur http://127.0.0.1:${port}/`)
})
