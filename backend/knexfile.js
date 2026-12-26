// Importe le fichier de configuration des variables d'environnement.
import "./src/config/env.js";

// Création d'un objet contenant les informations nécessaires pour se connecter à la base de données.
const connection = {
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    allowPublicKeyRetrieval: true
};

// Exportation de la configuration de Knex (Migrations).
export default {
    development: {
        client: "mysql2",
        connection,
        migrations: {
            directory: "./src/database/migrations",
            extension: "js"
        },
        seeds: {
            directory: "./src/database/seeds",
            extension: "js"
        }
    }
};
