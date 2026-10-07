import jwt from "jsonwebtoken";

import { jwtSecret } from "../config/env.js";

import { errorResponse } from "../utils/apiResponse.js";

export default (req, res, next) => {

    const header = req.headers.authorization;

    if (!header) {
        return errorResponse(res, 401, "Token requis");
    }

    const match = header.match(/^Bearer\s+(\S+)$/i);
    if (!match) {
        return errorResponse(res, 401, "Format de token invalide");
    }

    try {
        const decoded = jwt.verify(match[1], jwtSecret);

        req.user = decoded; // on stocke les infos user
        next();

    } catch (err) {
        return errorResponse(res, 401, "Token invalide ou expiré");
    }
};