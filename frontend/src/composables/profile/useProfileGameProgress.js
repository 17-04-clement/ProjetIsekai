// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { onMounted, ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useProfileGameProgress() {

    const { logout } = useAuth();

    const gameProgress = ref(null);
    const loading = ref(true);
    const error = ref('');

    async function loadGameProgress() {

        loading.value = true;
        error.value = '';

        try {

            const response = await api.get('/game-progress');
            const progress = response.data?.data;

            if (!progress || typeof progress !== 'object') {
                throw new Error('Les données de progression reçues sont invalides.');
            }

            gameProgress.value = progress;

        } catch (requestError) {

            error.value = requestError.response?.data?.message || requestError.message || 'Impossible de charger votre progression.';

            if (requestError.response?.status === 401) {
                await logout();
            }

        } finally {
            loading.value = false;
        };
    };

    onMounted(loadGameProgress);

    return {
        gameProgress,
        loading,
        error,
        loadGameProgress
    };
};
