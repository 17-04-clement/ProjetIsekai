// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la/des variable(s) réactives utilisée(s) dans le composable.
export function useAdminDeleteItem() {

    const { logout } = useAuth();

    const isLoading = ref(false);
    const error = ref(null);

    const handleDeleteItem = async (itemId) => {

        isLoading.value = true;
        error.value = null;

        try {

            await api.delete(`/items/${itemId}`);

            return true;

        } catch (err) {

            error.value = err.response?.data?.message || 'Une erreur est survenue lors de la suppression de l\'objet.';

            if (err.response?.status === 401) {
                await logout();
            }

            return false;

        } finally {
            isLoading.value = false;
        }
    };

    return {
        isLoading,
        error,
        handleDeleteItem
    };

};
