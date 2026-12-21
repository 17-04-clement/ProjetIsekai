// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { computed, onMounted, onUnmounted, ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useUserAllDungeons({ level, progress, autoLoad = true }) {

    const dungeonCatalog = ref([]);
    const dungeonsLoading = ref(true);
    const dungeonsError = ref(null);
    const dungeonsRefreshError = ref(null);

    const dungeonRefreshInterval = 60000;
    let dungeonRefreshTimer = null;
    let dungeonRequestInProgress = false;
    let dungeonsLoaded = false;

    const dungeons = computed(() => dungeonCatalog.value.map((dungeon) => ({
        ...dungeon,
        unlocked: level.value >= Number(dungeon.required_level),
        inProgress: dungeon.id === progress.value?.active_dungeon_id
    })));

    async function loadDungeons() {

        if (dungeonRequestInProgress) return;

        dungeonRequestInProgress = true;
        const isInitialLoad = !dungeonsLoaded;

        if (isInitialLoad) {
            dungeonsLoading.value = true;
            dungeonsError.value = null;
        } else {
            dungeonsRefreshError.value = null;
        }

        try {

            const response = await api.get('/dungeons');

            if (!Array.isArray(response.data.data)) {
                throw new Error("La réponse de l’API des donjons n’est pas une liste valide.");
            }

            dungeonCatalog.value = response.data.data;

            dungeonsLoaded = true;
            dungeonsRefreshError.value = null;

        } catch (requestError) {

            if (isInitialLoad) {
                dungeonsError.value = requestError;
            } else {
                dungeonsRefreshError.value = requestError;
            }

        } finally {

            dungeonRequestInProgress = false;

            if (isInitialLoad) {
                dungeonsLoading.value = false;
            }
        };
    };

    function refreshDungeonsWhenVisible() {
        if (document.visibilityState === 'visible') {
            loadDungeons();
        }
    };

    if (autoLoad) {

        onMounted(() => {

            loadDungeons();

            dungeonRefreshTimer = window.setInterval(loadDungeons, dungeonRefreshInterval);

            document.addEventListener('visibilitychange', refreshDungeonsWhenVisible);
            window.addEventListener('focus', refreshDungeonsWhenVisible);
        });
    };

    onUnmounted(() => {

        if (dungeonRefreshTimer !== null) {
            window.clearInterval(dungeonRefreshTimer);
        }

        document.removeEventListener('visibilitychange', refreshDungeonsWhenVisible);
        window.removeEventListener('focus', refreshDungeonsWhenVisible);
    });

    return {
        dungeons,
        dungeonsLoading,
        dungeonsError,
        dungeonsRefreshError,
        loadDungeons
    };
};
