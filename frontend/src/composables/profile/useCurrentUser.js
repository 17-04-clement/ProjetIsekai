// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref, onMounted } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api';

// Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useCurrentUser({ autoLoad = true } = {}) {

    const { logout } = useAuth();

    const user = ref(null);
    const loading = ref(true);
    const error = ref(null);

    async function loadUser() {

        loading.value = true;

        try {

            const response = await api.get('/me');

            user.value = response.data.data;

            error.value = null;

            return user.value;

        } catch (requestError) {

            error.value = requestError;

            if (requestError.response?.status === 401) {
                await logout();
            }

            return null;

        } finally {
            loading.value = false;
        };
    };

    if (autoLoad) {
        onMounted(() => {
            loadUser();
        });
    }

    return {
        user,
        loading,
        error,
        loadUser,
    };
};
