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

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET doit contenir au moins 32 caractères");
}

export const jwtSecret = process.env.JWT_SECRET;
