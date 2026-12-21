// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

const UINT32_MAX = 4294967295;

// Helper interne pour valider les valeurs d'un butin
function isValidLootEntry({ drop_chance, quantity_min, quantity_max }) {

    const chance = Number(drop_chance);
    const min = Number(quantity_min);
    const max = Number(quantity_max);

    return (
        Number.isFinite(chance) && chance >= 0 && chance <= 100 &&
        Number.isInteger(min) && min >= 1 && min <= UINT32_MAX &&
        Number.isInteger(max) && max >= min && max <= UINT32_MAX
    );
}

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
export function useAdminMonsterLoots() {

    const { logout } = useAuth();

    const loots = ref([]);
    const loading = ref(false);
    const isSubmitting = ref(false);
    const error = ref('');
    const actionError = ref('');
    const successMessage = ref('');

    let requestId = 0;

    function clearActionMessages() {
        actionError.value = '';
        successMessage.value = '';
    }

    // 1. Chargement de la liste des butins du monstre
    async function loadLoots(monsterId) {

        const currentRequestId = ++requestId;

        loots.value = [];
        loading.value = true;
        error.value = '';

        try {

            const response = await api.get(`/monsters/admin/${encodeURIComponent(monsterId)}/loots`);
            const result = response.data?.data;

            if (!Array.isArray(result)) {
                throw new Error('La liste des butins du monstre reçue est invalide.');
            }

            if (currentRequestId === requestId) {
                loots.value = result;
            }

        } catch (requestError) {

            if (currentRequestId !== requestId) return;

            error.value = formatApiError(requestError, 'Une erreur est survenue lors du chargement des butins du monstre.');

            if (requestError.response?.status === 401) {
                await logout();
            }

        } finally {
            if (currentRequestId === requestId) {
                loading.value = false;
            }
        }
    }

    // 2. Ajout de nouveaux butins
    async function addLoots(monsterId, newLoots) {

        if (isSubmitting.value) return false;

        clearActionMessages();

        if (!Array.isArray(newLoots) || newLoots.length === 0) {
            actionError.value = 'Sélectionnez au moins un butin.';
            return false;
        }

        const hasInvalidLoot = newLoots.some(
            (loot) => !Number.isInteger(Number(loot.loot_id)) || Number(loot.loot_id) < 1 || !isValidLootEntry(loot)
        );

        if (hasInvalidLoot) {
            actionError.value = 'Vérifiez les chances de drop et les quantités de chaque butin.';
            return false;
        }

        isSubmitting.value = true;

        try {

            const response = await api.post(`/monsters/${encodeURIComponent(monsterId)}/loots`, {
                loots: newLoots.map((loot) => ({
                    loot_id: Number(loot.loot_id),
                    drop_chance: Number(loot.drop_chance),
                    quantity_min: Number(loot.quantity_min),
                    quantity_max: Number(loot.quantity_max)
                }))
            });

            successMessage.value = response.data?.message || 'Les butins ont été ajoutés au monstre.';

            return true;

        } catch (requestError) {

            actionError.value = formatApiError(requestError, 'Une erreur est survenue lors de l’ajout des butins au monstre.');

            if (requestError.response?.status === 401) {
                await logout();
            }

            return false;

        } finally {
            isSubmitting.value = false;
        }
    }

    // 3. Modification d'un butin existant
    async function updateMonsterLoot(monsterId, lootId, lootData) {

        if (isSubmitting.value) return false;

        clearActionMessages();

        if (!isValidLootEntry(lootData)) {
            actionError.value = 'Vérifiez la chance de drop et les quantités indiquées.';
            return false;
        }

        isSubmitting.value = true;

        try {

            const payload = {
                drop_chance: Number(lootData.drop_chance),
                quantity_min: Number(lootData.quantity_min),
                quantity_max: Number(lootData.quantity_max)
            };

            const response = await api.patch(
                `/monsters/${encodeURIComponent(monsterId)}/loots/${encodeURIComponent(lootId)}`,
                payload
            );

            successMessage.value = response.data?.message || 'Les paramètres du butin ont été modifiés.';

            return true;

        } catch (requestError) {

            actionError.value = formatApiError(requestError, 'Une erreur est survenue lors de la modification du butin.');

            if (requestError.response?.status === 401) {
                await logout();
            }

            return false;

        } finally {
            isSubmitting.value = false;
        }
    }

    // 4. Suppression d'un butin
    async function deleteMonsterLoot(monsterId, lootId) {

        if (isSubmitting.value) return false;

        clearActionMessages();

        isSubmitting.value = true;

        try {

            const response = await api.delete(
                `/monsters/${encodeURIComponent(monsterId)}/loots/${encodeURIComponent(lootId)}`
            );

            successMessage.value = response.data?.message || 'Le butin a été retiré du monstre.';

            return true;

        } catch (requestError) {

            actionError.value = formatApiError(requestError, 'Une erreur est survenue lors du retrait du butin.');

            if (requestError.response?.status === 401) {
                await logout();
            }

            return false;

        } finally {
            isSubmitting.value = false;
        };
    };

    return {
        loots,
        loading,
        isSubmitting,
        error,
        actionError,
        successMessage,
        clearActionMessages,
        loadLoots,
        addLoots,
        updateMonsterLoot,
        deleteMonsterLoot
    };
};
