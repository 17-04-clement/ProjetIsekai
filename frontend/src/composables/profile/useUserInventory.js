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

            error.value = requestError.response?.data?.message || 'Impossible de vendre cet objet.';

            throw requestError;
        };
    };

    async function getSelectedUserInventoryItem(itemId) {

        error.value = '';

        try {

            const response = await api.get(`/me/inventory/${itemId}`);

            itemSelected.value = response.data.data;

        } catch (err) {
            error.value = "Erreur de récupération de l'objet sélectionné...";
        };
    };

    async function removeQuantityFromSelectedItem(itemId, quantityToRemove) {

        error.value = '';

        try {

            const response = await api.patch(`/me/inventory/${itemId}`, { removeQuantity: quantityToRemove });

            itemSelected.value = response.data.data;

        } catch (err) {
            error.value = "Erreur de mise à jour de l'objet sélectionné...";
        };
    };

    async function deleteSelectedItem(itemId) {

        error.value = '';

        try {

            await api.delete(`/me/inventory/${itemId}`);

            itemSelected.value = null;

        } catch (err) {
            error.value = "Erreur de suppression de l'objet sélectionné...";
        };
    };

    onMounted(loadUserInventory);

    return {
        userInventory,
        loading,
        error,
        loadUserInventory,
        sellItemFromInventory,
        itemSelected,
        getSelectedUserInventoryItem,
        removeQuantityFromSelectedItem,
        deleteSelectedItem
    };
};
