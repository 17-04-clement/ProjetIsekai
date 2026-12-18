// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Importation du composables de l'utilsateur connecté.
import { useCurrentUser } from '@/composables/profile/useCurrentUser.js';

// Importation de la/des fonction(s) utilitaire(s)
import { getLabel } from '@/utils/helpers.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useIsekaiGame({ autoLoad = true } = {}) {

    const { user, loading, error: profileError, loadUser } = useCurrentUser({ autoLoad });

    const progress = ref(null);
    const progressLoading = ref(true);
    const progressError = ref(null);
    const isRevealed = ref(false);
    const showIntroduction = ref(false);
    const showGameHub = ref(false);
    const gameError = ref('');
    const dungeonCatalog = ref([]);
    const dungeonsLoading = ref(true);
    const dungeonsError = ref(null);
    const dungeonsRefreshError = ref(null);

    const timers = [];
    const dungeonRefreshInterval = 60000;
    let dungeonRefreshTimer = null;
    let dungeonRequestInProgress = false;
    let dungeonsLoaded = false;

    const level = computed(() => Number(progress.value?.level) || 1);
    const gold = computed(() => Number(progress.value?.gold) || 0);
    const weaponLabel = computed(() => getLabel('arme', user.value?.weapon, { classe: user.value?.class }));
    const classLabel = computed(() => getLabel('classe', user.value?.class));
    const dungeons = computed(() => dungeonCatalog.value.map((dungeon) => ({
        ...dungeon,
        unlocked: level.value >= Number(dungeon.required_level),
        inProgress: dungeon.id === progress.value?.active_dungeon_id
    })));
    
    async function loadDungeons() {

        if (dungeonRequestInProgress) {
            return;
        }

        dungeonRequestInProgress = true;

        const isInitialLoad = !dungeonsLoaded;

        if (isInitialLoad) {
            dungeonsLoading.value = true;
            dungeonsError.value = null;
        } else {
            dungeonsRefreshError.value = null;
        }

        try {

            const dungeonsResponse = await api.get('/dungeons');

            if (!Array.isArray(dungeonsResponse.data.data)) {
                throw new Error("La réponse de l’API des donjons n’est pas une liste valide.");
            }

            dungeonCatalog.value = dungeonsResponse.data.data;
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

    function beginIntroduction() {

        gameError.value = '';

        if (profileError.value || progressError.value || !user.value || !progress.value) {
            return;
        }

        if (progress.value.intro_seen) {
            isRevealed.value = true;
            showGameHub.value = true;
            return;
        }

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reducedMotion) {
            isRevealed.value = true;
            showIntroduction.value = true;
            return;
        }

        timers.push(setTimeout(() => {
            isRevealed.value = true;
        }, 25000));

        timers.push(setTimeout(() => {
            showIntroduction.value = true;
        }, 25000));
    };

    async function loadGameProgress() {

        progressLoading.value = true;
        progressError.value = null;

        try {

            const response = await api.get('/game-progress');

            progress.value = response.data.data;

        } catch (error) {
            progressError.value = error;

        } finally {
            progressLoading.value = false;
        };
    };

    function skipIntroduction() {

        timers.forEach(clearTimeout);

        isRevealed.value = true;
        showIntroduction.value = true;
    };

    async function enterGameHub() {

        gameError.value = '';

        try {

            const response = await api.patch('/game-progress/intro-seen', {});

            progress.value = response.data.data;

            showGameHub.value = true;

        } catch {
            gameError.value = 'Impossible d’enregistrer votre progression. Vérifiez votre connexion et réessayez.';
        };
    };

    async function startDungeonCombat(dungeonId) {

        gameError.value = '';

        try {

            const response = await api.post(`/game-progress/dungeons/${encodeURIComponent(dungeonId)}/combat`);

            progress.value = response.data.data.progress;

            return response.data.data;

        } catch (requestError) {

            gameError.value = 'Impossible de charger le combat. Vérifiez votre connexion et réessayez.';

            throw requestError;
        };
    };

    async function performDungeonCombatAction(dungeonId, action, turn) {

        gameError.value = '';

        try {

            const response = await api.post(`/game-progress/dungeons/${encodeURIComponent(dungeonId)}/combat/actions`, { action, turn });

            progress.value = response.data.data.progress;

            return response.data.data;

        } catch (requestError) {

            gameError.value = 'Impossible d’enregistrer votre action. Vérifiez votre connexion et réessayez.';

            throw requestError;
        };
    };

    async function retryProfileLoad() {
        await Promise.all([loadUser(), loadGameProgress(), loadDungeons()]);
    };

    watch([loading, progressLoading], ([isProfileLoading, isProgressLoading]) => {
        if (!isProfileLoading && !isProgressLoading) {
            beginIntroduction();
        }
    });

    if (autoLoad) {

        onMounted(loadGameProgress);

        onMounted(() => {

            loadDungeons();

            dungeonRefreshTimer = window.setInterval(loadDungeons, dungeonRefreshInterval);

            document.addEventListener('visibilitychange', refreshDungeonsWhenVisible);

            window.addEventListener('focus', refreshDungeonsWhenVisible);
        });
    }

    onUnmounted(() => {

        timers.forEach(clearTimeout);

        if (dungeonRefreshTimer !== null) {
            window.clearInterval(dungeonRefreshTimer);
        }

        document.removeEventListener('visibilitychange', refreshDungeonsWhenVisible);

        window.removeEventListener('focus', refreshDungeonsWhenVisible);
    });

    return {
        user,
        loading,
        profileError,
        progress,
        progressLoading,
        progressError,
        isRevealed,
        showIntroduction,
        showGameHub,
        gameError,
        level,
        gold,
        weaponLabel,
        classLabel,
        dungeons,
        dungeonsLoading,
        dungeonsError,
        dungeonsRefreshError,
        loadGameProgress,
        beginIntroduction,
        skipIntroduction,
        enterGameHub,
        startDungeonCombat,
        performDungeonCombatAction,
        retryProfileLoad,
        loadDungeons
    };
};
