// Importation de la bibliothèque de gestion des tokens JWT.
import jwt from "jsonwebtoken";

// Importation de la clé secrète utilisée pour vérifier les tokens.
import { jwtSecret } from "../config/env.js";

// Importation de l'utilitaire de standardisation des réponses HTTP en cas d'erreur.
import { errorResponse } from "../utils/apiResponse.js";

// Middleware d'authentification et de vérification du token JWT.
export default (req, res, next) => {

    // Récupération de l'en-tête d'autorisation de la requête.
    const header = req.headers.authorization;

    // Refuser l'accès si aucun token n'est fourni.
    if (!header) {
        return errorResponse(res, 401, "Token requis");
    }

    // Vérifier le format de l'en-tête Bearer et extraire le token.
    const match = header.match(/^Bearer\s+(\S+)$/i);

    if (!match) {
        return errorResponse(res, 401, "Format de token invalide");
    }

    try {

        // Vérifier le token et décoder les informations qu'il contient.
        const decoded = jwt.verify(match[1], jwtSecret);

        // Stocker les informations de l'utilisateur dans la requête.
        req.user = decoded;

        // Autoriser la poursuite du traitement de la requête.
        next();

    } catch (err) {
        // Refuser l'accès si le token est invalide ou expiré.
        return errorResponse(res, 401, "Token invalide ou expiré");
    };
};