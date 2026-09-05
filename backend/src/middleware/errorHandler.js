export default (err, req, res, next) => {
    
    console.error(err);

    const status = err.code === "ER_DUP_ENTRY" ? 409 : (err.statusCode || 500);
    const message = status === 409
        ? "Cette adresse email est déjà utilisée"
        : (status === 500 ? "Erreur interne du serveur" : err.message);

    res.status(status).json({ error: message });
};
