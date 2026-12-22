// Importation de l'utilitaire de standardisation des réponses HTTP en cas d'erreur.
import { errorResponse } from "../utils/apiResponse.js";

// Correspondance entre les codes d'erreur de Multer et les codes de statut HTTP.
const MULTER_STATUS_CODES = {
    LIMIT_FILE_SIZE: 413,
    LIMIT_FILE_COUNT: 400,
    LIMIT_UNEXPECTED_FILE: 400,
    LIMIT_PART_COUNT: 400,
    LIMIT_FIELD_KEY: 400,
    LIMIT_FIELD_VALUE: 400,
    LIMIT_FIELD_COUNT: 400,
    LIMIT_FIELD_NESTING: 400
};

// Middleware global de gestion des erreurs.
// Les quatre paramètres (err, _req, res, _next) sont obligatoires pour qu'Express l'identifie comme un gestionnaire d'erreurs.
export default (err, _req, res, _next) => {

    const isDuplicateEntry = err?.code === "ER_DUP_ENTRY";
    const isMulterError = err?.name === "MulterError";

    // Détermination du code de statut HTTP
    let status = err?.statusCode || err?.status || 500;

    if (isDuplicateEntry) {
        status = 409;
    } else if (isMulterError) {
        status = MULTER_STATUS_CODES[err.code] || 400;
    }

    // On ne pollue pas la console avec les erreurs client (400, 404, 409...)
    if (status >= 500) {
        console.error(err);
    }

    // Détermination du message à renvoyer au client
    let message = status === 500 ? "Erreur interne du serveur" : (err?.message || "Une erreur est survenue");

    if (isDuplicateEntry) {
        message = "Cette ressource existe déjà";
    } else if (isMulterError) {
        message = err.code === "LIMIT_FILE_SIZE"
            ? "L'image ne doit pas dépasser 5 Mo."
            : "Fichier ou formulaire d'upload invalide.";
    }

    return errorResponse(res, status, message);
};
