// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { computed, onMounted, ref, watch } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Importation du composables de l'utilsateur connecté.
import { useUserCurrent } from '@/composables/profile/useUserCurrent.js';
import { useUserGameIntro } from './useUserGameIntro.js';
import { useUserAllDungeons } from '../dungeons/useUserAllDungeons.js';
import { useUserDungeonCombat } from './useUserDungeonCombat.js';

// Importation de la/des fonction(s) utilitaire(s)
import { getLabel } from '@/utils/helpers.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useUserIsekaiGame({ autoLoad = true } = {}) {

    const {
        user,
        loading,
        error: profileError,
        loadUser
    } = useUserCurrent({ autoLoad });

    const progress = ref(null);
    const progressLoading = ref(true);
    const progressError = ref(null);
    const gameError = ref('');

    const level = computed(() => Number(progress.value?.level) || 1);
    const gold = computed(() => Number(progress.value?.gold) || 0);
    const weaponLabel = computed(() => getLabel('arme', user.value?.weapon, { classe: user.value?.class }));
    const classLabel = computed(() => getLabel('classe', user.value?.class));

    const intro = useUserGameIntro({ user, profileError, progress, progressError, gameError });
    const dungeonState = useUserAllDungeons({ level, progress, autoLoad });
    const combat = useUserDungeonCombat({ progress, gameError });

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

    async function retryProfileLoad() {
        await Promise.all([loadUser(), loadGameProgress(), dungeonState.loadDungeons()]);
    }

    watch([loading, progressLoading], ([isProfileLoading, isProgressLoading]) => {
        if (!isProfileLoading && !isProgressLoading) {
            intro.beginIntroduction();
        }
    });

    if (autoLoad) {
        onMounted(loadGameProgress);
    }

    return {
        user,
        loading,
        profileError,
        progress,
        progressLoading,
        progressError,
        gameError,
        level,
        gold,
        weaponLabel,
        classLabel,
        loadGameProgress,
        retryProfileLoad,
        ...intro,
        ...dungeonState,
        ...combat
    };
};
