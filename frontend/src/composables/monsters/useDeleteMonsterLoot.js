// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useDeleteMonsterLoot() {

    const { logout } = useAuth();

    const isLoading = ref(false);
    const error = ref('');
    const successMessage = ref('');

    async function deleteMonsterLoot(monsterId, lootId) {

        if (isLoading.value) {
            return false;
        }

        isLoading.value = true;
        error.value = '';
        successMessage.value = '';

        try {

            const response = await api.delete(`/monsters/${encodeURIComponent(monsterId)}/loots/${encodeURIComponent(lootId)}`);
            
            successMessage.value = response.data?.message || 'Le butin a été retiré du monstre.';
            
            return true;

        } catch (requestError) {

            error.value = requestError.response?.data?.message || 'Une erreur est survenue lors du retrait du butin.';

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
        deleteMonsterLoot
    };
};
