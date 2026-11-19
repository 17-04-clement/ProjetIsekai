// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { onBeforeUnmount, reactive, ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de constante.
const lootSlugPattern = /^[a-z0-9]+(?:_[a-z0-9]+)*$/;

export function useCreateLoot() {

    const { logout } = useAuth();

    const error = ref('');
    const success = ref('');
    const isSubmitting = ref(false);
    const imageFile = ref(null);
    const imageInput = ref(null);
    const imagePreviewUrl = ref('');
    const form = reactive({
        slug: '',
        name: '',
        description: '',
    });

    function clearImagePreview() {
        if (imagePreviewUrl.value) {
            URL.revokeObjectURL(imagePreviewUrl.value);
            imagePreviewUrl.value = '';
        }
    };

    function resetForm() {

        form.slug = '';
        form.name = '';
        form.description = '';
        imageFile.value = null;

        clearImagePreview();

        if (imageInput.value) {
            imageInput.value.value = '';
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
    };

    function validateForm() {

        const slug = form.slug.trim();
        const name = form.name.trim();
        const description = form.description.trim();

        if (!slug) {
            error.value = 'Le slug du butin est obligatoire.';
            return false;
        }

        if (slug.length > 64) {
            error.value = 'Le slug du butin ne peut pas dépasser 64 caractères.';
            return false;
        }

        if (!lootSlugPattern.test(slug)) {
            error.value = 'Le slug du butin n\'est pas au format requis.';
            return false;
        }

        if (!name) {
            error.value = 'Le nom du butin est obligatoire.';
            return false;
        }

        if (name.length > 100) {
            error.value = 'Le nom du butin ne peut pas dépasser 100 caractères.';
            return false;
        }

        if (!description) {
            error.value = 'La description du butin est obligatoire.';
            return false;
        }

        if (description.length > 1000) {
            error.value = 'La description ne peut pas dépasser 1 000 caractères.';
            return false;
        }

        if (!imageFile.value) {
            error.value = 'L\'image du butin est obligatoire.';
            return false;
        }

        if (!['image/jpeg', 'image/png', 'image/webp'].includes(imageFile.value.type)) {
            error.value = "L'image doit être au format JPEG, PNG ou WebP.";
            return false;
        }

        if (imageFile.value.size > 5 * 1024 * 1024) {
            error.value = "L'image ne doit pas dépasser 5 Mo.";
            return false;
        }

        return true;
    };

    async function createLoot() {

        if (isSubmitting.value) {
            return false;
        }

        clearMessages();

        if (!validateForm()) {
            return false;
        }

        isSubmitting.value = true;

        try {

            const lootData = new FormData();

            lootData.append('slug', form.slug.trim());
            lootData.append('name', form.name.trim());
            lootData.append('description', form.description.trim());
            lootData.append('image', imageFile.value);

            const response = await api.post('/loots', lootData);

            success.value = response.data.message || 'Le butin a été créé avec succès.';

            resetForm();

            return true;

        } catch (requestError) {

            const responseData = requestError.response?.data;
            const validationDetails = responseData?.data?.details;

            if (Array.isArray(validationDetails) && validationDetails.length > 0) {
                error.value = `${responseData.message}: ${validationDetails.map((detail) => detail.message).join(' ')}`;
            } else {
                error.value = responseData?.message || 'Une erreur est survenue lors de la création du loot.';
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
        isSubmitting,
        imageFile,
        imagePreviewUrl,
        imageInput,
        setImageFile,
        createLoot,
        clearMessages
    };
};
