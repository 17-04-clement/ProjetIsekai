// Importation de l'utilitaire de standardisation des réponses HTTP en cas d'erreur.
import { errorResponse } from "../utils/apiResponse.js";

// Middleware de validation des données à partir d'un schéma.
export const validate = (schema, property = "body") => (req, res, next) => {
    
    // Validation des données de la requête selon le schéma fourni.
    const result = schema.safeParse(req[property]);

    // Retourner une erreur si les données ne respectent pas le schéma.
    if (!result.success) {
        return errorResponse(res, 400, "Données invalides", {
            details: result.error.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message
            }))
        });
    }

    // Remplacer les données initiales par les données validées.
    req[property] = result.data;

    // Autoriser la poursuite du traitement de la requête.
    next();
};
