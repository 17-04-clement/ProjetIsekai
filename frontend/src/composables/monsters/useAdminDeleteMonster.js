// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useAdminDeleteMonster() {

    const { logout } = useAuth();

    const isLoading = ref(false);
    const error = ref(null);

    const handleDeleteMonster = async (monsterId) => {

        isLoading.value = true;
        error.value = null;

        try {

            const response = await api.delete(`/monsters/${monsterId}`);

            return response.data?.message || 'Le monstre a été supprimé avec succès.';

        } catch (err) {

            error.value = err.response?.data?.message || 'Une erreur est survenue lors de la suppression du monstre.';

            if (err.response?.status === 401) {
                await logout();
            }

            return false;

        } finally {
            isLoading.value = false;
        };
    };

    return {
        isLoading,
        error,
        handleDeleteMonster
    };
};
