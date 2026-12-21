// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Helper interne pour extraire les messages d'erreur API
function formatApiError(requestError, fallbackMessage) {

    const responseData = requestError.response?.data;

    const details = responseData?.data?.details;

    if (Array.isArray(details) && details.length > 0) {
        return `${responseData.message}: ${details.map((detail) => detail.message).join(' ')}`;
    }

    return responseData?.message || requestError.message || fallbackMessage;
}

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useAdminDungeonMonsters() {

    const { logout } = useAuth();

    const monsters = ref([]);
    const loading = ref(false);
    const isSubmitting = ref(false);
    const error = ref('');
    const actionError = ref('');
    const successMessage = ref('');

    let requestId = 0;

    function clearActionMessages() {
        actionError.value = '';
        successMessage.value = '';
    };

    // 1. Chargement de la liste des monstres du donjon
    async function loadMonsters(dungeonId) {

        const currentRequestId = ++requestId;

        monsters.value = [];
        loading.value = true;
        error.value = '';

        try {

            const response = await api.get(`/dungeons/admin/${encodeURIComponent(dungeonId)}/monsters`);

            const result = response.data?.data;

            if (!Array.isArray(result)) {
                throw new Error('La liste des monstres du donjon reçue est invalide.');
            }

            if (currentRequestId === requestId) {
                monsters.value = result;
            }

        } catch (requestError) {

            if (currentRequestId !== requestId) return;

            error.value = formatApiError(requestError, 'Une erreur est survenue lors du chargement des monstres du donjon.');

            if (requestError.response?.status === 401) {
                await logout();
            }

        } finally {

            if (currentRequestId === requestId) {
                loading.value = false;
            }

        };
    };

    // 2. Ajout de nouveaux monstres au donjon
    async function addMonsters(dungeonId, monsterIds) {

        if (isSubmitting.value) return false;

        clearActionMessages();

        const parsedMonsterIds = Array.isArray(monsterIds) ? monsterIds.map(Number) : [];

        if (parsedMonsterIds.length === 0 || parsedMonsterIds.some((id) => !Number.isInteger(id) || id < 1)) {
            actionError.value = 'Sélectionnez au moins un monstre à ajouter au donjon.';
            return false;
        }

        isSubmitting.value = true;

        try {

            const response = await api.post(`/dungeons/${encodeURIComponent(dungeonId)}/monsters`, {
                monster_ids: parsedMonsterIds
            });

            successMessage.value = response.data?.message || 'Les monstres ont été ajoutés au donjon.';

            await loadMonsters(dungeonId);

            return true;

        } catch (requestError) {

            actionError.value = formatApiError(requestError, 'Une erreur est survenue lors de l’ajout du monstre au donjon.');

            if (requestError.response?.status === 401) {
                await logout();
            }

            return false;

        } finally {
            isSubmitting.value = false;
        };
    };

    // 3. Modification de la position d'un monstre
    async function updatePosition(dungeonId, currentPosition, newPosition) {

        if (isSubmitting.value) return false;

        clearActionMessages();

        const parsedPosition = Number(newPosition);

        if (!Number.isInteger(parsedPosition) || parsedPosition < 1) {
            actionError.value = 'Sélectionnez une position valide.';
            return false;
        }

        isSubmitting.value = true;

        try {

            const response = await api.patch(
                `/dungeons/${encodeURIComponent(dungeonId)}/monsters/${encodeURIComponent(currentPosition)}`,
                { new_position: parsedPosition }
            );

            successMessage.value = response.data?.message || 'La position du monstre a été mise à jour.';
            await loadMonsters(dungeonId);

            return true;

        } catch (requestError) {

            actionError.value = formatApiError(requestError, 'Une erreur est survenue lors de la modification de la position.');

            if (requestError.response?.status === 401) {
                await logout();
            }

            return false;

        } finally {
            isSubmitting.value = false;
        };
    };

    // 4. Suppression d'un monstre du donjon
    async function deleteDungeonMonster(dungeonId, position) {

        if (isSubmitting.value) return false;

        clearActionMessages();
        isSubmitting.value = true;

        try {

            const response = await api.delete(
                `/dungeons/${encodeURIComponent(dungeonId)}/monsters/${encodeURIComponent(position)}`
            );

            successMessage.value = response.data?.message || 'Le monstre a été retiré du donjon.';

            await loadMonsters(dungeonId);

            return true;

        } catch (requestError) {

            actionError.value = formatApiError(requestError, 'Une erreur est survenue lors du retrait du monstre du donjon.');

            if (requestError.response?.status === 401) {
                await logout();
            }

            return false;

        } finally {
            isSubmitting.value = false;
        };
    };

    return {
        monsters,
        loading,
        isSubmitting,
        error,
        actionError,
        successMessage,
        clearActionMessages,
        loadMonsters,
        addMonsters,
        updatePosition,
        deleteDungeonMonster
    };
};
