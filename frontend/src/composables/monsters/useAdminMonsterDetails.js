// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useAdminMonsterDetails() {

    const { logout } = useAuth();

    const monster = ref(null);
    const loading = ref(false);
    const error = ref('');

    let requestId = 0;

    async function loadMonster(monsterId) {

        const currentRequestId = ++requestId;

        monster.value = null;
        loading.value = true;
        error.value = '';

        try {

            const response = await api.get(`/monsters/admin/${encodeURIComponent(monsterId)}`);
            const result = response.data?.data;

            if (!result || typeof result !== 'object') {
                throw new Error('Les données du monstre reçues sont invalides.');
            }

            if (currentRequestId === requestId) {
                monster.value = result;
            }

        } catch (requestError) {

            if (currentRequestId !== requestId) {
                return;
            }

            error.value = requestError.response?.data?.message
                || requestError.message
                || 'Une erreur est survenue lors du chargement du monstre.';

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
        monster,
        loading,
        error,
        loadMonster
    };
};
