// Importation de Multer pour la gestion des fichiers envoyés.
import multer from "multer";

// Importation de la fonction de création des erreurs HTTP.
import { createHttpError } from "../../utils/errors.js";

// Configuration du middleware Multer pour la gestion et la validation des images.
const uploadMiddleware = multer({

    // Stockage temporaire des fichiers en mémoire.
    storage: multer.memoryStorage(),

    // Définition des limites de téléversement.
    limits: {
        fileSize: 5 * 1024 * 1024, // Taille maximale de 5 Mo par fichier.
        files: 1
    },

    // Vérification du format de l'image envoyée.
    fileFilter: (req, file, callback) => {

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        // Rejet du fichier si son format n'est pas autorisé.
        if (!allowedTypes.includes(file.mimetype)) {
            return callback(createHttpError(400, "Format d'image non autorisé."));
        }

        // Acceptation du fichier si son format est autorisé.
        callback(null, true);
    }
});

// Exportation du middleware de téléversement.
export default uploadMiddleware;
