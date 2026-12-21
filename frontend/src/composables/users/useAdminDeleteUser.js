// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useAdminDeleteUser() {

    const isLoading = ref(false);
    const error = ref(null);

    const handleDeleteUser = async (userId) => {

        isLoading.value = true;
        error.value = null;

        try {

            await api.delete(`/users/${userId}`);

            return true;

        } catch (err) {

            error.value = err;

            return false;

        } finally {
            isLoading.value = false;
        };
    };

    return {
        handleDeleteUser,
        isLoading,
        error
    };
};
