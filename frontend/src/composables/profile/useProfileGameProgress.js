// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { onMounted, ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useProfileGameProgress({ autoLoad = true } = {}) {

    const { logout } = useAuth();

    const gameProgress = ref(null);
    const loading = ref(false);
    const error = ref('');
    const userDungeon = ref(null);
    const userDungeonStatsLoading = ref(false);
    const userDungeonStatsError = ref('');

    async function handleUserDungeonError(requestError, fallbackMessage) {

        userDungeonStatsError.value = requestError.response?.data?.message || requestError.message || fallbackMessage;

        if (requestError.response?.status === 401) {
            await logout();
        }
    };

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

    async function loadUserDungeonStats(dungeonId) {  // GET by dungeonID, dungeon stats by user id and dungeon id

        userDungeonStatsLoading.value = true;
        userDungeonStatsError.value = '';
        userDungeon.value = null;

        try {

            const response = await api.get(`/me/user-dungeons/${encodeURIComponent(dungeonId)}`);
            const userDungeonStats = response.data?.data;

            if (userDungeonStats !== null && (
                typeof userDungeonStats !== 'object' ||
                Array.isArray(userDungeonStats)
            )) {
                throw new Error('Les statistiques du donjon sont invalides.');
            }

            userDungeon.value = userDungeonStats;

        } catch (requestError) {

            await handleUserDungeonError(requestError,'Impossible de charger les statistiques du donjon.');

        } finally {
            userDungeonStatsLoading.value = false;
        };
    };

    if (autoLoad) {
        onMounted(loadGameProgress);
    }

    return {
        gameProgress,
        loading,
        error,
        loadGameProgress,
        userDungeon,
        userDungeonStatsLoading,
        userDungeonStatsError,
        loadUserDungeonStats // GET ID; retourne null si le joueur n'a pas encore exploré ce donjon.
    };
};
