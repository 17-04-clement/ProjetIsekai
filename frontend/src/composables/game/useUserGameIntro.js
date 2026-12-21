// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { onUnmounted, ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useUserGameIntro({ user, profileError, progress, progressError, gameError }) {

    const isRevealed = ref(false);
    const showIntroduction = ref(false);
    const showGameHub = ref(false);
    const timers = [];

    function clearTimers() {
        timers.forEach(clearTimeout);
        timers.length = 0;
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
            showIntroduction.value = true;
        }, 25000));
    };

    function skipIntroduction() {
        clearTimers();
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

    onUnmounted(clearTimers);

    return {
        isRevealed,
        showIntroduction,
        showGameHub,
        beginIntroduction,
        skipIntroduction,
        enterGameHub
    };
};
