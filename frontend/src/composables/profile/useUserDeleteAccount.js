// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useUserDeleteAccount() {

    const isLoading = ref(false);
    const error = ref('');

    const handleDeleteAccount = async (password) => {

        isLoading.value = true;
        error.value = '';

        try {

            await api.delete('/me/delete', { data: { password } });

            return true;

        } catch (requestError) {
            
            const validationMessage = requestError.response?.data?.data?.details?.find((detail) => detail.field === 'password')?.message;

            error.value = validationMessage || requestError.response?.data?.message || 'Une erreur est survenue lors de la suppression du compte.';

            return false;

        } finally {
            isLoading.value = false;
        };
    };

    return {
        handleDeleteAccount,
        isLoading,
        error
    };
};
