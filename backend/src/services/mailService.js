// Importation de nodemailer pour l'envoi d'e-mails depuis l'application.
import nodemailer from "nodemailer";

// Importation des paramètres de configuration du serveur mail.
import { mailHost, mailPort, mailUser, mailPassword, mailFrom } from "../config/env.js";

// Création du transporteur SMTP pour l'envoi des e-mails
const transporter = nodemailer.createTransport({
    host: mailHost,
    port: mailPort,
    secure: mailPort === 465,
    auth: {
        user: mailUser,
        pass: mailPassword
    }
});

// Vérification de la connexion au serveur SMTP
transporter.verify((error) => {
    if (error) {
        console.error("Erreur connexion SMTP :", error);
    } else {
        console.log("Connexion SMTP Gmail réussie !");
    }
});

// Fonction d'envoi d'un e-mail de réinitialisation du mot de passe
export const sendPasswordResetEmail = async (to, resetLink) => {
    
    await transporter.sendMail({
        from: mailFrom,
        to,
        subject: "Réinitialisation de votre mot de passe",
        // Contenu du mail avec le lien de réinitialisation
        text: [
            "Bonjour de votre Isekai !",
            "",
            `Vous avez fait une demande de réinitialisation du mot de passe pour le compte de l'adresse magique : ${to},`,
            "",
            "Cliquez sur ce lien pour réinitialiser votre mot de passe et réaccéder à votre aventure ! :",
            resetLink,
            "",
            "Si cela ne vient pas de votre part, veuillez ignorer ce mail...",
            "",
            "Cordialement votre Isekai."
        ].join("\n")

    });
};
