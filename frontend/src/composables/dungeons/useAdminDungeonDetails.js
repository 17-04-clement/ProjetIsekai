// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useAdminDungeonDetails() {

    let requestId = 0;

    const { logout } = useAuth();

    const dungeon = ref(null);
    const loading = ref(false);
    const error = ref('');

    async function loadDungeon(dungeonId) {
        
        const currentRequestId = ++requestId;

        dungeon.value = null;
        loading.value = true;
        error.value = '';

        try {

            const response = await api.get(`/dungeons/admin/${encodeURIComponent(dungeonId)}`);

            const result = response.data?.data;

            if (!result || typeof result !== 'object') {
                throw new Error('Les données du donjon reçues sont invalides.');
            }

            if (currentRequestId !== requestId) {
                return;
            }

            dungeon.value = result;

        } catch (requestError) {
            
            if (currentRequestId !== requestId) {
                return;
            }

            error.value = requestError.response?.data?.message || requestError.message || 'Une erreur est survenue lors du chargement du donjon.';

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
        dungeon,
        loading,
        error,
        loadDungeon
    };
};
