// Middleware de journalisation des requêtes HTTP.
export default (req, res, next) => {

    // Définition des chemins à exclure de la journalisation.
    const ignored = [
        "/favicon.ico",
        "/.well-known"
    ];

    // Ignorer les requêtes correspondant aux chemins exclus.
    if (ignored.some(path => req.originalUrl.startsWith(path))) {
        return next();
    }

    // Affichage de l'heure, de la méthode HTTP et de l'URL demandée.
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`);

    // Autoriser la poursuite du traitement de la requête.
    next();
};
