import jwt from "jsonwebtoken";
import { jwtSecret } from "../config/env.js";

export default (req, res, next) => {

    const header = req.headers.authorization;

    if (!header) {
        return res.status(401).json({ error: "Token requis" });
    }

    const match = header.match(/^Bearer\s+(\S+)$/i);
    if (!match) {
        return res.status(401).json({ error: "Format de token invalide" });
    }

    try {
        const decoded = jwt.verify(match[1], jwtSecret);

        req.user = decoded; // on stocke les infos user
        next();

    } catch (err) {
        return res.status(401).json({ error: "Invalid token" });
    }
};