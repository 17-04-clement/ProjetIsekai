import multer from "multer";
import { createHttpError } from "../utils/errors.js";

const uploadMiddleware = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 5 * 1024 * 1024, // Image de 5 Mo maximum
        files: 1
    },

    fileFilter: (req, file, callback) => {
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.mimetype)) {
            return callback(
                createHttpError(400, "Format d'image non autorisé.")
            );
        }

        callback(null, true);
    }
});

export default uploadMiddleware;
