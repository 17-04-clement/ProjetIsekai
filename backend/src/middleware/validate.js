import { errorResponse } from "../utils/apiResponse.js";

export const validate = (schema, property = "body") => (req, res, next) => {
    
    const result = schema.safeParse(req[property]);

    if (!result.success) {
        return errorResponse(res, 400, "Données invalides", {
            details: result.error.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message
            }))
        });
    }

    req[property] = result.data;
    next();
};
