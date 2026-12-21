// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref, onMounted } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api';

// Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useUserShopInventory({ isAdmin = false, autoLoad = true } = {}) {

    const { logout } = useAuth();

    const itemShopSelected = ref(null);
    const itemLoading = ref(false);
    const shopInventory = ref([]);
    const shopLoading = ref(true);
    const shopError = ref(null);
    const shopLoadError = ref(null);
    const isMutating = ref(false);

    let selectedItemRequestId = 0;

    async function handleRequestError(requestError, fallbackMessage) {

        const responseData = requestError.response?.data;
        const validationDetails = responseData?.data?.details;

        if (Array.isArray(validationDetails) && validationDetails.length > 0) {
            shopError.value = `${responseData.message}: ${validationDetails.map((detail) => detail.message).join(' ')}`;
        } else {
            shopError.value = responseData?.message || requestError.message || fallbackMessage;
        }

        if (requestError.response?.status === 401) {
            await logout();
        }
    };

    async function loadShopInventory() {

        shopLoading.value = true;
        shopError.value = null;
        shopLoadError.value = null;

        try {

            const route = isAdmin ? '/shop-inventory/admin' : '/shop-inventory';
            const response = await api.get(route);

            if (!Array.isArray(response.data.data)) {
                throw new Error("La réponse de l’API de l'inventaire du magasin n’est pas une liste valide.");
            }

            shopInventory.value = response.data.data;
            
        } catch (requestError) {

            await handleRequestError(requestError, "Une erreur est survenue lors du chargement du magasin.");

            shopLoadError.value = shopError.value;
            
        } finally {
            shopLoading.value = false;
        };
    };

    async function getSelectedItemShopInventory(itemId) {

        const requestId = ++selectedItemRequestId;

        itemLoading.value = true;
        shopError.value = null;

        try {

            const route = isAdmin ? `/shop-inventory/admin/${encodeURIComponent(itemId)}` : `/shop-inventory/${encodeURIComponent(itemId)}`;

            const response = await api.get(route);

            const result = response.data?.data;

            if (!result || typeof result !== 'object') {
                throw new Error("Les données de l'objet du magasin reçues sont invalides.");
            }

            if (requestId !== selectedItemRequestId) {
                return false;
            }

            itemShopSelected.value = result;

            return true;

        } catch (requestError) {

            if (requestId !== selectedItemRequestId) {
                return false;
            }

            await handleRequestError(requestError, "Une erreur est survenue lors du chargement de l'objet du magasin.");

            return false;

        } finally {
            if (requestId === selectedItemRequestId) {
                itemLoading.value = false;
            }
        };
    };

    async function addItemShopInventory(itemShopData) {
        
        if (isMutating.value) {
            return false;
        }

        shopError.value = null;
        isMutating.value = true;

        try {

            await api.post('/shop-inventory', itemShopData);

            return true;

        } catch (requestError) {
    
            await handleRequestError(requestError, "Une erreur est survenue lors de l'ajout de l'objet au magasin.");

            return false;

        } finally {
            isMutating.value = false;
        };
    };

    async function updateSelectedItemShopInventory(itemId, itemShopData) {

        if (isMutating.value) {
            return false;
        }

        shopError.value = null;
        isMutating.value = true;

        try {

            await api.patch(`/shop-inventory/${encodeURIComponent(itemId)}`, itemShopData);

            return true;

        } catch (requestError) {
    
            await handleRequestError(requestError, "Une erreur est survenue lors de la mise à jour de l'objet du magasin.");

            return false;

        } finally {
            isMutating.value = false;
        };
    };

    async function deleteSelectedItemShopInventory(itemId) {
        
        if (isMutating.value) {
            return false;
        }

        shopError.value = null;
        isMutating.value = true;

        try {

            await api.delete(`/shop-inventory/${encodeURIComponent(itemId)}`);

            return true;

        } catch (requestError) {
    
            await handleRequestError(requestError, "Une erreur est survenue lors du retrait de l'objet du magasin.");

            return false;

        } finally {
            isMutating.value = false;
        };
    };

    async function buySelectedItemShopInventory(itemId, buyData) {

        if (isMutating.value) {
            return false;
        }

        shopError.value = null;
        isMutating.value = true;

        try {

            await api.patch(`/shop-inventory/buy/${encodeURIComponent(itemId)}`, buyData);

            return true;

        } catch (requestError) {
    
            await handleRequestError(requestError, "Une erreur est survenue lors de l'achat de l'objet du magasin.");

            return false;

        } finally {
            isMutating.value = false;
        };
    };

    if (autoLoad) {
        onMounted(loadShopInventory);
    }

    return {
        shopInventory,
        shopLoading,
        shopError,
        shopLoadError,
        itemLoading,
        isMutating,
        loadShopInventory,
        itemShopSelected,
        getSelectedItemShopInventory,
        addItemShopInventory,
        updateSelectedItemShopInventory,
        deleteSelectedItemShopInventory,
        buySelectedItemShopInventory
    };
};
