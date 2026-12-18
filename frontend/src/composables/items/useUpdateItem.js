// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { onBeforeUnmount, reactive, ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de constante.
const itemSlugPattern = /^[a-z0-9]+(?:_[a-z0-9]+)*$/;
const itemTypeAliases = new Map([
    ['Butin', 'Ressource'],
    ['Ressources', 'Ressource'],
    ['Potions', 'Potion']
]);

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useUpdateItem() {

    const { logout } = useAuth();

    const form = reactive({
        slug: '',
        name: '',
        type: '',
        sell_price: 0,
        description: '',
        imageUrl: null
    });

    const error = ref('');
    const success = ref('');
    const isLoading = ref(false);
    const isLoaded = ref(false);
    const isSubmitting = ref(false);
    const imageFile = ref(null);
    const imageInput = ref(null);
    const imagePreviewUrl = ref('');

    function clearImagePreview() {
        if (imagePreviewUrl.value) {
            URL.revokeObjectURL(imagePreviewUrl.value);
            imagePreviewUrl.value = '';
        }
    };

    function setImageFile(event) {

        imageFile.value = event.target.files?.[0] || null;

        clearImagePreview();

        if (imageFile.value) {
            imagePreviewUrl.value = URL.createObjectURL(imageFile.value);
        }

        clearMessages();
    };

    onBeforeUnmount(clearImagePreview);

    function clearMessages() {
        error.value = '';
        success.value = '';
    }

    let loadRequestId = 0;

    async function loadItem(itemId) {
        
        const requestId = ++loadRequestId;

        isLoading.value = true;
        isLoaded.value = false;

        clearMessages();

        try {

            const response = await api.get(`/items/${encodeURIComponent(itemId)}`);
            const item = response.data?.data;

            if (!item || typeof item !== 'object') {
                throw new Error('Les données de l\'objet reçues sont invalides.');
            }

            if (requestId !== loadRequestId) {
                return false;
            }

            form.slug = item.slug || '';
            form.name = item.name || '';
            form.type = itemTypeAliases.get(item.type) || item.type || '';
            form.sell_price = item.sell_price || 0;
            form.description = item.description || '';
            form.imageUrl = item.image_url ?? null;
            imageFile.value = null;

            clearImagePreview();

            if (imageInput.value) {
                imageInput.value.value = '';
            }

            isLoaded.value = true;
            
            return true;

        } catch (requestError) {

            if (requestId !== loadRequestId) {
                return false;
            }

            const responseData = requestError.response?.data;

            error.value = responseData?.message || requestError.message || 'Une erreur est survenue lors du chargement de l\'objet.';

            if (requestError.response?.status === 401) {
                await logout();
            }

            return false;

        } finally {
            if (requestId === loadRequestId) {
                isLoading.value = false;
            }
        };
    };

    function validateForm() {

        const slug = form.slug.trim();
        const name = form.name.trim();
        const type = form.type.trim();
        const sell_price = form.sell_price;
        const description = form.description.trim();

        if (!slug) {
            error.value = 'Le slug de l\'objet est obligatoire.';
            return false;
        }

        if (slug.length > 64) {
            error.value = 'Le slugde l\'objet ne peut pas dépasser 64 caractères.';
            return false;
        }

        if (!itemSlugPattern.test(slug)) {
            error.value = 'Le slug de l\'objet n\'est pas au format requis.';
            return false;
        }

        if (!name) {
            error.value = 'Le nom de l\'objet est obligatoire.';
            return false;
        }

        if (name.length > 100) {
            error.value = 'Le nom de l\'objet ne peut pas dépasser 100 caractères.';
            return false;
        }

        if (!type) {
            error.value = 'Le type de l\'objet est obligatoire.';
            return false;
        }

        if (type.length > 100) {
            error.value = 'Le type de l\'objet ne peut pas dépasser 100 caractères.';
            return false;
        }

        if (sell_price === null || sell_price === undefined || sell_price === '') {
            error.value = 'Le prix de vente de l\'objet est obligatoire.';
            return false;
        }

        if (!Number.isFinite(Number(sell_price))) {
            error.value = 'Le prix de vente doit être un nombre valide.';
            return false;
        }

        if (Number(sell_price) < 0) {
            error.value = 'Le prix de vente doit être positif ou égal à zéro.';
            return false;
        }

        if (!description) {
            error.value = 'La description de l\'objet est obligatoire.';
            return false;
        }

        if (description.length > 1000) {
            error.value = 'La description ne peut pas dépasser 1 000 caractères.';
            return false;
        }

        if (imageFile.value && !['image/jpeg', 'image/png', 'image/webp'].includes(imageFile.value.type)) {
            error.value = "L'image doit être au format JPEG, PNG ou WebP.";
            return false;
        }

        if (imageFile.value && imageFile.value.size > 5 * 1024 * 1024) {
            error.value = "L'image ne doit pas dépasser 5 Mo.";
            return false;
        }

        return true;
    };

    async function updateItem(itemId) {

        if (isLoading.value || !isLoaded.value || isSubmitting.value) {
            return false;
        }

        clearMessages();

        if (!validateForm()) {
            return false;
        }

        isSubmitting.value = true;

        try {

            const itemData = {
                name: form.name.trim(),
                slug: form.slug.trim(),
                type: form.type.trim(),
                sell_price: form.sell_price,
                description: form.description.trim()
            };

            let response;

            if (imageFile.value) {

                const formData = new FormData();

                Object.entries(itemData).forEach(([field, value]) => {
                    formData.append(field, String(value));
                });

                formData.append('image', imageFile.value);

                response = await api.patch(`/items/${itemId}`, formData);

            } else {
                response = await api.patch(`/items/${itemId}`, itemData);
            }

            form.imageUrl = response.data?.data?.image_url ?? form.imageUrl;
            imageFile.value = null;

            clearImagePreview();

            if (imageInput.value) {
                imageInput.value.value = '';
            }

            success.value = response.data.message || 'L\'objet  a été modifié avec succès.';

            return true;

        } catch (requestError) {

            const responseData = requestError.response?.data;
            const validationDetails = responseData?.data?.details;

            if (Array.isArray(validationDetails) && validationDetails.length > 0) {
                error.value = `${responseData.message}: ${validationDetails.map((detail) => detail.message).join(' ')}`;
            } else {
                error.value = responseData?.message || 'Une erreur est survenue lors de la modification de l\'objet.';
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
        form,
        error,
        success,
        isLoading,
        isLoaded,
        isSubmitting,
        imageFile,
        imagePreviewUrl,
        imageInput,
        setImageFile,
        loadItem,
        updateItem,
        clearMessages
    };
};
