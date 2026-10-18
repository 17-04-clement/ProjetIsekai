import { computed, onMounted, onUnmounted, ref, watch } from 'vue';

import api from '@/services/api.js';

import { useCurrentUser } from '@/composables/useCurrentUser.js';

import { getLabel } from '@/utils/helpers.js';

export function useIsekaiGame() {

    const { user, loading, error: profileError, loadUser } = useCurrentUser();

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

    const timers = [];

    const level = computed(() => Number(progress.value?.level) || 1);
    const gold = computed(() => Number(progress.value?.gold) || 0);
    const inventory = computed(() => Array.isArray(progress.value?.inventory) ? progress.value.inventory : []);
    const weaponLabel = computed(() => getLabel('arme', user.value?.weapon, { classe: user.value?.class }));
    const classLabel = computed(() => getLabel('classe', user.value?.class));

    const dungeons = computed(() => dungeonCatalog.value.map((dungeon) => ({
        ...dungeon,
        unlocked: level.value >= Number(dungeon.required_level)
    })));
    
    async function loadDungeons() {
        dungeonsLoading.value = true;
        dungeonsError.value = null;

        try {
            const dungeonsResponse = await api.get('/dungeons');

            if (!Array.isArray(dungeonsResponse.data.data)) {
                throw new Error("La réponse de l’API des donjons n’est pas une liste valide.");
            }

            dungeonCatalog.value = dungeonsResponse.data.data;

        } catch (error) {
            dungeonsError.value = error;

        } finally {
            dungeonsLoading.value = false;
        }
    }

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
    }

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
        }
    }

    function skipIntroduction() {
        timers.forEach(clearTimeout);

        isRevealed.value = true;
        showIntroduction.value = true;
    }

    async function enterGameHub() {

        gameError.value = '';

        try {

            const response = await api.patch('/game-progress/intro-seen', {});

            progress.value = response.data.data;

            showGameHub.value = true;

        } catch {
            gameError.value = 'Impossible d’enregistrer votre progression. Vérifiez votre connexion et réessayez.';
        }
    }

    async function retryProfileLoad() {
        await Promise.all([loadUser(), loadGameProgress(), loadDungeons()]);
    }

    watch([loading, progressLoading], ([isProfileLoading, isProgressLoading]) => {
        if (!isProfileLoading && !isProgressLoading) {
            beginIntroduction();
        }
    });

    onMounted(loadGameProgress);
    onMounted(() => {
        loadDungeons();
    });

    onUnmounted(() => {
        timers.forEach(clearTimeout);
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
        inventory,
        weaponLabel,
        classLabel,
        dungeons,
        dungeonsLoading,
        dungeonsError,
        beginIntroduction,
        skipIntroduction,
        enterGameHub,
        retryProfileLoad,
        loadDungeons
    };
};
