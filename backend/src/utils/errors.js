// Fonction créant une erreur HTTP avec un code de statut et un message.
export const createHttpError = (statusCode, message) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};
