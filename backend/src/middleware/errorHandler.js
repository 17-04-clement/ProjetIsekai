import { errorResponse } from "../utils/apiResponse.js";

export default (err, req, res, next) => {
    
    console.error(err);

    const isDuplicateEntry = err.code === "ER_DUP_ENTRY";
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
    const isMulterError = err.name === "MulterError";
    const multerStatus = isMulterError ? multerStatusCodes[err.code] : undefined;
    const status = isDuplicateEntry
        ? 409
        : (multerStatus || err.statusCode || 500);
    const message = isDuplicateEntry
        ? "Cette adresse email est déjà utilisée"
        : (isMulterError && err.code === "LIMIT_FILE_SIZE"
            ? "L'image ne doit pas dépasser 5 Mo."
            : (isMulterError
                ? "Fichier ou formulaire d'upload invalide."
                : (status === 500 ? "Erreur interne du serveur" : err.message)));

    return errorResponse(res, status, message);
};
