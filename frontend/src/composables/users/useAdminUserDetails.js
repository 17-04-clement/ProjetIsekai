// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useAdminUserDetails() {

    const { logout } = useAuth();

    const user = ref(null);
    const loading = ref(false);
    const error = ref('');

    let requestId = 0;

    async function loadUser(userId) {

        const currentRequestId = ++requestId;

        user.value = null;
        loading.value = true;
        error.value = '';

        try {

            const response = await api.get(`/users/${encodeURIComponent(userId)}`);
            const result = response.data?.data;

            if (!result || typeof result !== 'object') {
                throw new Error('Les données de l’utilisateur reçues sont invalides.');
            }

            if (currentRequestId !== requestId) {
                return;
            }

            user.value = result;

        } catch (requestError) {

            if (currentRequestId !== requestId) {
                return;
            }

            error.value = requestError.response?.data?.message || requestError.message || 'Une erreur est survenue lors du chargement de l’utilisateur.';

            if (requestError.response?.status === 401) {
                await logout();
            }

        } finally {
            if (currentRequestId === requestId) {
                loading.value = false;
            }
        };
    };

    return {
        user,
        loading,
        error,
        loadUser
    };
};
