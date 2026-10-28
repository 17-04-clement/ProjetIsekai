import * as uploadDungeonImageServices from "../services/uploadDungeonImageServices.js";

import { successResponse } from "../utils/apiResponse.js";
import { apiPublicUrl } from "../config/env.js";

// POST /upload
export const upload = async (req, res, next) => {
    try {
        const url = await uploadDungeonImageServices.upload(
            req.file,
            apiPublicUrl
        );

        return successResponse(res, "Image sauvegardée avec succès", url);
    } catch (error) {
        next(error);
        return;
    }
};
