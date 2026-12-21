// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref, onMounted } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api';

// Importation du routeur pour rediriger l'utilisateur après la vérification.
import { useRouter } from 'vue-router';

// Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
import { getToken, useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useUserCurrent({ autoLoad = true } = {}) {

    const { logout } = useAuth();

    const router = useRouter();

    const user = ref(null);
    const loading = ref(true);
    const error = ref(null);
    const isCheckingSession = ref(false);
    const sessionError = ref('');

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

    async function continueAsReturningUser() {

        sessionError.value = '';

        if (!getToken()) {
            await router.push({ name: 'login' });
            return;
        }

        isCheckingSession.value = true;

        try {

            await api.get('/me');

            await router.replace({ name: 'dashboard' });

        } catch (requestError) {

            if (requestError.response?.status === 401) {
                await logout();
                return;
            }

            sessionError.value = requestError.response?.data?.message || 'Impossible de vérifier votre session. Veuillez réessayer.';

        } finally {
            isCheckingSession.value = false;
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
        isCheckingSession,
        sessionError,
        continueAsReturningUser
    };
};
