// Importation du module pour gérer les fichiers et dossiers de manière asynchrone (lecture, écriture, suppression...).
import fs from "node:fs/promises";

// Importation du module pour manipuler les chemins de fichiers et de dossiers.
import path from "node:path";

// Importation de la fonction pour générer des identifiants uniques (UUID).
import { randomUUID } from "node:crypto";

// Importation de la fonction pour convertir une URL de fichier en chemin de fichier local.
import { fileURLToPath } from "node:url";

// Importation de la fonction de création des erreurs HTTP.
import { createHttpError } from "../../utils/errors.js";

// Récupération du chemin absolu du fichier actuel à partir de son URL.
const currentFile = fileURLToPath(import.meta.url);

// Récupération du chemin du dossier dans lequel se trouve le fichier actuel.
const currentDir = path.dirname(currentFile);

// Chemin vers le dossier contenant les images des donjons.
const uploadsFolder = path.resolve(
    currentDir,
    "../../../uploads/images/dungeons"
);

// Types d'image autorisés
const allowedTypes = new Map([
    ["image/jpeg", ".jpg"],
    ["image/png", ".png"],
    ["image/webp", ".webp"]
]);

const signatureValidators = new Map([
    ["image/jpeg", (buffer) =>
        buffer.length >= 3 &&
        buffer[0] === 0xff &&
        buffer[1] === 0xd8 &&
        buffer[2] === 0xff],
    ["image/png", (buffer) =>
        buffer.length >= 8 &&
        buffer.subarray(0, 8).equals(
            Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
        )],
    ["image/webp", (buffer) =>
        buffer.length >= 12 &&
        buffer.toString("ascii", 0, 4) === "RIFF" &&
        buffer.toString("ascii", 8, 12) === "WEBP"]
]);

// Vérification de l'image reçue.
const validateImage = (image) => {

    if (!image?.buffer?.length) {
        throw createHttpError(400, "Aucune image reçue.");
    }

    const extension = allowedTypes.get(image.mimetype);

    if (!extension) {
        throw createHttpError(400, "Format d'image non autorisé.");
    }

    if (!signatureValidators.get(image.mimetype)(image.buffer)) {
        throw createHttpError(400, "Le contenu ne correspond pas au format d'image déclaré.");
    }

    return extension;
};

// Obtenir le chemin de l'image transformé.
const getManagedDungeonImagePath = (imageUrl, baseUrl) => {

    if (!imageUrl) {
        return null;
    }

    let publicBaseUrl;
    let candidateUrl;
    try {
        publicBaseUrl = new URL(baseUrl);
        candidateUrl = new URL(imageUrl);
    } catch {
        return null;
    };

    const imagePathPrefix = `${publicBaseUrl.pathname.replace(/\/+$/, "")}/images/dungeons/`;

    if (
        candidateUrl.origin !== publicBaseUrl.origin ||
        !candidateUrl.pathname.startsWith(imagePathPrefix) ||
        candidateUrl.search ||
        candidateUrl.hash
    ) {
        return null;
    }

    const fileName = candidateUrl.pathname.slice(imagePathPrefix.length);

    if (
        path.basename(fileName) !== fileName ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$/.test(fileName)
    ) {
        return null;
    }

    return path.join(uploadsFolder, fileName);
};

// Vérification si l'image reçue est la même.
export const isSameDungeonImage = async (image, imageUrl, baseUrl) => {

    validateImage(image);

    const existingImagePath = getManagedDungeonImagePath(imageUrl, baseUrl);

    if (!existingImagePath) {
        return false;
    }

    try {

        const existingImage = await fs.readFile(existingImagePath);

        return image.buffer.equals(existingImage);

    } catch (error) {

        if (error.code === "ENOENT") {
            return false;
        }

        throw error;
    };
};

// Fonction qui sauvegarde l'image.
export const saveDungeonImage = async (image, baseUrl) => {

    const extension = validateImage(image);

    // Création du dossier si nécessaire
    await fs.mkdir(uploadsFolder, { recursive: true });

    // Nom unique
    const fileName = `${randomUUID()}${extension}`;
    // Chemin complet du fichier
    const filePath = path.join(uploadsFolder, fileName);

    try {

        await fs.writeFile(filePath, image.buffer, { flag: "wx" });

    } catch (error) {

        try {
    
            await fs.rm(filePath, { force: true });

        } catch (cleanupError) {
            console.error("Impossible de nettoyer le fichier d'image incomplet.", cleanupError);
        };

        throw error;
    };

    const url = `${baseUrl}/images/dungeons/${fileName}`;

    return { filePath, url };
};

// Fonction supprimant l'image reçue par le chemin donné.
export const removeDungeonImage = async (filePath) => {
    await fs.rm(filePath, { force: true });
};

// Fonction supprimant l'image transformé reçue.
export const removeManagedDungeonImageByUrl = async (imageUrl, baseUrl) => {

    const filePath = getManagedDungeonImagePath(imageUrl, baseUrl);

    if (!filePath) {
        return false;
    }

    await removeDungeonImage(filePath);

    return true;
};
