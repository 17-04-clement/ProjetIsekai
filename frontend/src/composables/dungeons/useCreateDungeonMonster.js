// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

export function useCreateDungeonMonster() {

    const { logout } = useAuth();

    const error = ref('');
    const isSubmitting = ref(false);

    async function addMonsters(dungeonId, monsterIds) {

        if (isSubmitting.value) {
            return false;
        }

        error.value = '';

        const parsedMonsterIds = monsterIds.map(Number);

        if (parsedMonsterIds.length === 0 || parsedMonsterIds.some((monsterId) => !Number.isInteger(monsterId) || monsterId < 1)) {
            error.value = 'Sélectionnez au moins un monstre à ajouter au donjon.';
            return false;
        }

        isSubmitting.value = true;

        try {

            await api.post(`/dungeons/${encodeURIComponent(dungeonId)}/monsters`,
                { monster_ids: parsedMonsterIds }
            );

            return true;

        } catch (requestError) {

            const responseData = requestError.response?.data;
            const validationDetails = responseData?.data?.details;

            if (Array.isArray(validationDetails) && validationDetails.length > 0) {
                error.value = `${responseData.message}: ${validationDetails.map((detail) => detail.message).join(' ')}`;
            } else {
                error.value = responseData?.message || 'Une erreur est survenue lors de l’ajout du monstre au donjon.';
            }

            if (requestError.response?.status === 401) {
                await logout();
            }

            return false;

        } finally {
            isSubmitting.value = false;
        };
    };

    return {
        error,
        isSubmitting,
        addMonsters
    };
};
