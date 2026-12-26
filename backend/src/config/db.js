// Importation des variables d'environnement.
import './env.js';

// Importation du module de gestion des connexions MySQL.
import mysql from "mysql2";

// Création du pool de connexions à la base de données.
const db = mysql.createPool({
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    allowPublicKeyRetrieval: true,
    waitForConnections: true, // Attente d'une connexion disponible si nécessaire.
    connectionLimit: 10 // Nombre maximum de connexions simultanées.
}).promise();

// Exportation du pool de connexions.
export default db;
