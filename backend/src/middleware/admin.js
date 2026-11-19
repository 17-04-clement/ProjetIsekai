// Importation de l'utilitaire de standardisation des réponses HTTP en cas d'erreur.
import { errorResponse } from "../utils/apiResponse.js";

// Middleware de vérification des droits administrateur.
export default (req, res, next) => {

    // Refuser l'accès si l'utilisateur ne possède pas le rôle administrateur.
    if (req.user.role !== "admin") {
        // Refuser l'accès si l'utilisateur n'est pas un admin.
        return errorResponse(res, 403, "Accès administrateur requis");
    }

    // Autoriser la poursuite du traitement de la requête.
    next();
};