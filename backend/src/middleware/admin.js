import { errorResponse } from "../utils/apiResponse.js";

export default (req, res, next) => {
    if (req.user.role !== "admin") {
        return errorResponse(res, 403, "Accès administrateur requis");
    }

    next();
};