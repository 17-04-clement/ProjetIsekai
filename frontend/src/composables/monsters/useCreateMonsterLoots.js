// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useCreateMonsterLoots() {

    const { logout } = useAuth();

    const error = ref('');
    const isSubmitting = ref(false);

    async function addLoots(monsterId, loots) {

        if (isSubmitting.value) {
            return false;
        }

        error.value = '';

        if (loots.length === 0) {
            error.value = 'Sélectionnez au moins un butin.';
            return false;
        }

        if (loots.some((loot) => (
            !Number.isInteger(Number(loot.loot_id))
            || Number(loot.loot_id) < 1
            || !Number.isFinite(Number(loot.drop_chance))
            || Number(loot.drop_chance) < 0
            || Number(loot.drop_chance) > 100
            || !Number.isInteger(Number(loot.quantity_min))
            || Number(loot.quantity_min) < 1
            || !Number.isInteger(Number(loot.quantity_max))
            || Number(loot.quantity_max) < Number(loot.quantity_min)
        ))) {
            error.value = 'Vérifiez les chances de drop et les quantités de chaque butin.';
            return false;
        }

        isSubmitting.value = true;

        try {

            await api.post(`/monsters/${encodeURIComponent(monsterId)}/loots`,
                {
                    loots: loots.map((loot) => ({
                        loot_id: Number(loot.loot_id),
                        drop_chance: Number(loot.drop_chance),
                        quantity_min: Number(loot.quantity_min),
                        quantity_max: Number(loot.quantity_max)
                    }))
                }
            );

            return true;

        } catch (requestError) {

            const responseData = requestError.response?.data;
            const details = responseData?.data?.details;

            error.value = Array.isArray(details) && details.length > 0
                ? `${responseData.message}: ${details.map((detail) => detail.message).join(' ')}`
                : responseData?.message || 'Une erreur est survenue lors de l’ajout des butins au monstre.';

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
        addLoots
    };
};
