import * as passwordService from "../services/passwordServices.js";

// POST /forgot-password
export const forgotPassword = async (req, res) => {
    await passwordService.forgotPassword(req.body.email);

    res.json({
        message: "Si cette adresse email correspond à un compte, un email de réinitialisation a été envoyé."
    });
};

// POST /password/reset-password
export const resetPassword = async (req, res) => {
    await passwordService.resetPassword(
        req.body.token,
        req.body.newPassword
    );

    res.json({
        message: "Mot de passe réinitialisé avec succès"
    });
};
