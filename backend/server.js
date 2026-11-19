// Importation du numéro de port depuis le fichier de configuration des variables d'environnement.
import { port } from './src/config/env.js';

// Importation de createServer depuis le module HTTP natif de Node.js (Cette fonction permet de créer un serveur HTTP).
import { createServer } from 'http';

// Importation de l'application Express configurée dans app.js.
import app from './src/app.js';

// Création du serveur HTTP en lui associant l'application Express (Express sera chargé de traiter les requêtes HTTP reçues par le serveur).
const server = createServer(app);

// Enregistrement d'un gestionnaire d'événements pour intercepter les erreurs pouvant survenir au niveau du serveur HTTP.
server.on('error', (err) => {

    if (err.code === 'EADDRINUSE') { // EADDRINUSE est un code d'erreur système qui signifie que l'adresse ou le port demandé est déjà utilisé.
        console.error(`Erreur : le port ${port} est déjà utilisé.`);
    } else {
        console.error("Erreur lors du démarrage du serveur :", err);
    }

    // Arrêt du processus Node.js avec un code indiquant une erreur.
    process.exit(1);
});

// Démarrage du serveur et mise en écoute des requêtes entrantes sur le port configuré.
server.listen(port, () => { console.log(`Le serveur écoute sur http://127.0.0.1:${port}/`) });
