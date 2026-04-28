// Charge les variables d'environnement définies dans .env
require('dotenv').config({ path: './.env', quiet:true })

// Définition du n° de port sur lequel le serveur va écouter
const port = process.env.PORT || 3000;

const http = require('http')
const app = require('./src/app'); // inclusion d'Express

// mise en oeuvre : on délègue la gestion des requêtes à Express
const server = http.createServer(app);

// Démarrage de l'écoute des requêtes sur le port indiqué
server.listen(port, () => {
    console.log(`Le serveur écoute sur http://127.0.0.1:${port}/`)
})