// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useUserDungeonCombat({ progress, gameError }) {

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

    return {
        startDungeonCombat,
        performDungeonCombatAction
    };
};
