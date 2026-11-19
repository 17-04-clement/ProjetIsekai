// Fonction permettant de construire et d'envoyer une réponse HTTP en cas de succès.
export const successResponse = (res, message, data = null, statusCode = 200) => {
    return res.status(statusCode).json({
        success: true,
        message,
        data
    });
};

// Fonction permettant de construire et d'envoyer une réponse HTTP en cas d'erreur.
export const errorResponse = (res, statusCode, message, data = null) => {
    return res.status(statusCode).json({
        success: false,
        message,
        data
    });
};
