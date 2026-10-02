import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const currentDirectory = dirname(fileURLToPath(import.meta.url));
const runtimePort = process.env.PORT;

dotenv.config({
    path: join(currentDirectory, '../../.env'),
    quiet: true,
    override: true
});

if (runtimePort) {
    process.env.PORT = runtimePort;
}

export const port = process.env.PORT || 3000;
export const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

export const mailHost = process.env.MAIL_HOST;
export const mailPort = Number(process.env.MAIL_PORT || 587);
export const mailUser = process.env.MAIL_USER;
export const mailPassword = process.env.MAIL_PASSWORD;
export const mailFrom = process.env.MAIL_FROM;

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET doit contenir au moins 32 caractères");
}

export const jwtSecret = process.env.JWT_SECRET;
