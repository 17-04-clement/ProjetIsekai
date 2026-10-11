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

    const timers = [];

    const level = computed(() => Number(progress.value?.level) || 1);
    const gold = computed(() => Number(progress.value?.gold) || 0);
    const inventory = computed(() => Array.isArray(progress.value?.inventory) ? progress.value.inventory : []);
    const weaponLabel = computed(() => getLabel('arme', user.value?.weapon, { classe: user.value?.class }));
    const classLabel = computed(() => getLabel('classe', user.value?.class));

    const dungeons = computed(() => [
            { id: 'forest', name: 'Forêt des murmures', level: 1, description: 'Votre première exploration, idéale pour prendre vos marques.' },
            { id: 'ruins', name: 'Ruines englouties', level: 3, description: 'Des galeries anciennes où sommeillent de nouveaux dangers.' },
            { id: 'citadel', name: 'Citadelle crépusculaire', level: 5, description: 'Un bastion oublié réservé aux aventuriers aguerris.' },
            { id: 'abyss', name: 'Abysses insondables', level: 7, description: 'Les profondeurs de l’inconnu, où seuls les plus braves osent s’aventurer.' },
            { id: 'dragon_lair', name: 'Antre du dragon', level: 10, description: 'Le repaire d’un dragon légendaire, ultime épreuve pour les héros les plus valeureux.' },
            { id: 'void_realm', name: 'Royaume du Vide', level: 15, description: 'Un drôle d’endroit où la gravité se comporte étrangement des plus puissants.' }
        ].map((dungeon) => ({
        ...dungeon,
        unlocked: level.value >= dungeon.level
    })));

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
        await Promise.all([loadUser(), loadGameProgress()]);
    }

    watch([loading, progressLoading], ([isProfileLoading, isProgressLoading]) => {
        if (!isProfileLoading && !isProgressLoading) {
            beginIntroduction();
        }
    });

    onMounted(loadGameProgress);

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
        beginIntroduction,
        skipIntroduction,
        enterGameHub,
        retryProfileLoad
    };
};
