// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue'

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useUserForgotPassword() {

    const email = ref("");
    const message = ref("");
    const error = ref("");
    const loading = ref(false);
    
    const handleForgotPassword = async () => {

        message.value = "";
        error.value = "";
        loading.value = true;

        try {

            const response = await api.post("/password/forgot-password", {
                email: email.value
            });

            message.value = response.data.message;

            email.value = "";

        } catch (err) {
            error.value = err.response?.data?.message || "Une erreur est survenue";
        } finally {
            loading.value = false;
        };
    };

    function clearMessage() {
        message.value = '';
    };

    return {
        email,
        message,
        error,
        loading,
        handleForgotPassword,
        clearMessage
    };
};
