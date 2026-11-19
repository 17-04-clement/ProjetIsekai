// Importation de l'utilitaire de standardisation des réponses HTTP en cas d'erreur.
import { errorResponse } from "../utils/apiResponse.js";

// Définition du middleware global de gestion des erreurs.
// Les quatre paramètres (err, req, res, next) permettent à Express de reconnaître cette fonction comme un middleware spécialisé dans la gestion des erreurs.
export default (err, req, res, next) => {
    
    console.error(err);

    // Vérification de la présence d'une erreur liée à une entrée déjà existante en base de données.
    // ER_DUP_ENTRY est un code d'erreur notamment utilisé par MySQL et MariaDB lorsqu'une contrainte d'unicité est violée.
    const isDuplicateEntry = err.code === "ER_DUP_ENTRY";

    // Définition d'une correspondance entre les codes d'erreur de Multer et les codes de statut HTTP à renvoyer au client.
    const multerStatusCodes = {
        LIMIT_FILE_SIZE: 413,
        LIMIT_FILE_COUNT: 400,
        LIMIT_UNEXPECTED_FILE: 400,
        LIMIT_PART_COUNT: 400,
        LIMIT_FIELD_KEY: 400,
        LIMIT_FIELD_VALUE: 400,
        LIMIT_FIELD_COUNT: 400,
        LIMIT_FIELD_NESTING: 400
    };

    // Vérification de la nature de l'erreur afin de déterminer
    const isMulterError = err.name === "MulterError";

    // Récupération du code de statut HTTP correspondant à l'erreur Multer.
    const multerStatus = isMulterError ? multerStatusCodes[err.code] : undefined;

    // Détermination du code de statut HTTP à renvoyer au client.
    const status = isDuplicateEntry ? 409 : (multerStatus || err.statusCode || 500);

    // Détermination du message à transmettre au client en fonction du type d'erreur rencontré.
    const message = isDuplicateEntry
        ? "Cette adresse email est déjà utilisée"
        : (isMulterError && err.code === "LIMIT_FILE_SIZE"
            ? "L'image ne doit pas dépasser 5 Mo."
            : (isMulterError
                ? "Fichier ou formulaire d'upload invalide."
                : (status === 500 ? "Erreur interne du serveur" : err.message)));

    return errorResponse(res, status, message);
};
