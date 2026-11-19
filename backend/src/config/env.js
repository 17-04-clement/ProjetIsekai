// Importation de dotenv pour le chargement des variables d'environnement.
import dotenv from 'dotenv';

// Importation des utilitaires de gestion des chemins de fichiers et des URL.
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Récupération du répertoire actuel du fichier.
const currentDirectory = dirname(fileURLToPath(import.meta.url));

// Sauvegarde du port éventuellement défini dans l'environnement d'exécution.
const runtimePort = process.env.PORT;

// Chargement du fichier .env situé à la racine du projet.
dotenv.config({
    path: join(currentDirectory, '../../.env'),
    quiet: true,
    override: true
});

// Conservation du port fourni par l'environnement d'exécution s'il existe.
if (runtimePort) {
    process.env.PORT = runtimePort;
}

// Exportation du port du serveur et de l'URL du frontend.
export const port = process.env.PORT || 3000;
export const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

// Récupération de l'URL publique de l'API ou utilisation de l'adresse locale par défaut.
const configuredApiPublicUrl = process.env.API_PUBLIC_URL || `http://localhost:${port}`;

// Validation de l'URL publique de l'API.
let parsedApiPublicUrl;
try {
    parsedApiPublicUrl = new URL(configuredApiPublicUrl);
} catch {
    throw new Error("API_PUBLIC_URL doit être une URL valide");
}

// Vérification du protocole et de l'absence d'informations ou de paramètres non autorisés.
if (!["http:", "https:"].includes(parsedApiPublicUrl.protocol) ||
    parsedApiPublicUrl.username ||
    parsedApiPublicUrl.password ||
    parsedApiPublicUrl.search ||
    parsedApiPublicUrl.hash) {
    throw new Error("API_PUBLIC_URL doit être une URL HTTP(S) sans identifiants, paramètres ni fragment");
}

// Exportation de l'URL publique après suppression des slashs finaux.
export const apiPublicUrl = parsedApiPublicUrl.href.replace(/\/+$/, "");

// Exportation des paramètres de connexion au serveur de messagerie.
export const mailHost = process.env.MAIL_HOST;
export const mailPort = Number(process.env.MAIL_PORT || 587);
export const mailUser = process.env.MAIL_USER;
export const mailPassword = process.env.MAIL_PASSWORD;
export const mailFrom = process.env.MAIL_FROM;

// Vérification de la présence et de la longueur minimale du secret JWT.
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET doit contenir au moins 32 caractères");
}

// Exportation du secret utilisé pour la signature des tokens JWT.
export const jwtSecret = process.env.JWT_SECRET;
