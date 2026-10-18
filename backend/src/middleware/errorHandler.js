import { errorResponse } from "../utils/apiResponse.js";

export default (err, req, res, next) => {
    
    console.error(err);

    const isDuplicateEntry = err.code === "ER_DUP_ENTRY";
    const status = isDuplicateEntry ? 409 : (err.statusCode || 500);
    const message = isDuplicateEntry
        ? "Cette adresse email est déjà utilisée"
        : (status === 500 ? "Erreur interne du serveur" : err.message);

    return errorResponse(res, status, message);
};
