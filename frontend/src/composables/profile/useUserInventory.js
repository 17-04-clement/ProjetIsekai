// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref, onMounted } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api';

// Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useUserInventory() {

    const { logout } = useAuth();

    const itemSelected = ref(null);
    const userInventory = ref([]);
    const loading = ref(true);
    const error = ref(null);

    async function loadUserInventory() {

        loading.value = true;
        error.value = null;

        try {

            const response = await api.get('/me/inventory');

            if (!Array.isArray(response.data.data)) {
                throw new Error("La réponse de l’API de l'inventaire de l'utilisateur n’est pas une liste valide.");
            }

            userInventory.value = response.data.data;
            
        } catch (requestError) {

            error.value = requestError;

            if (requestError.response?.status === 401) {
                await logout()
            }
            
        } finally {
            loading.value = false;
        };
    };

    async function sellItemFromInventory(itemId, quantity) {

        error.value = '';

        try {

            const response = await api.post(`/me/inventory/${itemId}/sell`, { quantity });

            userInventory.value = response.data.data;

            return response.data.data;

        } catch (requestError) {

            error.value = requestError;

            if (requestError.response?.status === 401) {
                await logout()
            }
        };
    };

    // Utilise un objet consommable (potion d'expérience) : retourne { success, message, data }.
    async function useItemFromInventory(itemId, quantity = 1) {

        try {

            const response = await api.post(`/me/inventory/${itemId}/use`, { quantity });

            // Rafraîchit l'inventaire sans afficher l'écran de chargement.
            const inventoryResponse = await api.get('/me/inventory');

            userInventory.value = inventoryResponse.data.data;

            const stillOwned = userInventory.value.some((item) => Number(item.item_id) === Number(itemId));

            if (stillOwned) {
                await getSelectedUserInventoryItem(itemId);
            } else {
                itemSelected.value = null;
            }

            return { success: true, message: response.data.message, data: response.data.data };

        } catch (requestError) {

            if (requestError.response?.status === 401) {
                await logout();
            }

            return {
                success: false,
                message: requestError.response?.data?.message || requestError.message || "Impossible d'utiliser cet objet"
            };
        };
    };

    async function getSelectedUserInventoryItem(itemId) {

        error.value = '';

        try {

            const response = await api.get(`/me/inventory/${itemId}`);

            itemSelected.value = response.data.data;

            console.log(itemSelected.value);

        } catch (requestError) {

            error.value = requestError;

            if (requestError.response?.status === 401) {
                await logout()
            }
        };
    };

    async function removeQuantityFromSelectedItem(itemId, quantityToRemove) {

        error.value = '';

        try {

            const response = await api.patch(`/me/inventory/${itemId}`, { removeQuantity: quantityToRemove });

            itemSelected.value = response.data.data;

        } catch (requestError) {

            error.value = requestError;

            if (requestError.response?.status === 401) {
                await logout()
            }
        };
    };

    async function deleteSelectedItem(itemId) {

        error.value = '';

        try {

            await api.delete(`/me/inventory/${itemId}`);

            itemSelected.value = null;

        } catch (requestError) {

            error.value = requestError;

            if (requestError.response?.status === 401) {
                await logout()
            }
        };
    };

    onMounted(loadUserInventory);

    return {
        userInventory,
        loading,
        error,
        loadUserInventory,
        sellItemFromInventory,
        useItemFromInventory,
        itemSelected,
        getSelectedUserInventoryItem,
        removeQuantityFromSelectedItem,
        deleteSelectedItem
    };
};
