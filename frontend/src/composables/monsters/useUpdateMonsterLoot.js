// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useUpdateMonsterLoot() {

    const { logout } = useAuth();

    const isLoading = ref(false);
    const error = ref('');
    const successMessage = ref('');

    async function updateMonsterLoot(monsterId, lootId, lootData) {

        if (isLoading.value) {
            return false;
        }

        error.value = '';
        successMessage.value = '';

        if (
            !Number.isFinite(Number(lootData.drop_chance))
            || Number(lootData.drop_chance) < 0
            || Number(lootData.drop_chance) > 100
            || !Number.isInteger(Number(lootData.quantity_min))
            || Number(lootData.quantity_min) < 1
            || Number(lootData.quantity_min) > 4294967295
            || !Number.isInteger(Number(lootData.quantity_max))
            || Number(lootData.quantity_max) < Number(lootData.quantity_min)
            || Number(lootData.quantity_max) > 4294967295
        ) {
            error.value = 'Vérifiez la chance de drop et les quantités indiquées.';
            return false;
        }

        isLoading.value = true;

        try {

            const response = await api.patch(`/monsters/${encodeURIComponent(monsterId)}/loots/${encodeURIComponent(lootId)}`,
                {
                    drop_chance: Number(lootData.drop_chance),
                    quantity_min: Number(lootData.quantity_min),
                    quantity_max: Number(lootData.quantity_max)
                }
            );

            successMessage.value = response.data?.message || 'Les paramètres du butin ont été modifiés.';

            return true;

        } catch (requestError) {

            const responseData = requestError.response?.data;
            const details = responseData?.data?.details;

            error.value = Array.isArray(details) && details.length > 0
                ? `${responseData.message}: ${details.map((detail) => detail.message).join(' ')}`
                : responseData?.message || 'Une erreur est survenue lors de la modification du butin.';

            if (requestError.response?.status === 401) {
                await logout();
            }

            return false;

        } finally {
            isLoading.value = false;
        };
    };

    return {
        isLoading,
        error,
        successMessage,
        updateMonsterLoot
    };
};
