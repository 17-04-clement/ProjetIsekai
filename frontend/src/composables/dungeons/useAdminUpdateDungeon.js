// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { onBeforeUnmount, reactive, ref, useTemplateRef } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useAdminUpdateDungeon() {

    const { logout } = useAuth();

    const form = reactive({
        name: '',
        requiredLevel: null,
        goldMin: 0,
        goldMax: 0,
        description: '',
        isActive: true,
        imageUrl: null
    });
    
    const error = ref('');
    const success = ref('');
    const isLoading = ref(false);
    const isLoaded = ref(false);
    const isSubmitting = ref(false);
    const imageFile = ref(null);
    const imageInput = useTemplateRef('imageInput');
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
    };

    let loadRequestId = 0;

    async function loadDungeon(dungeonId) {

        const requestId = ++loadRequestId;

        isLoading.value = true;
        isLoaded.value = false;

        clearMessages();

        try {

            const response = await api.get(`/dungeons/admin/${encodeURIComponent(dungeonId)}`);
            const dungeon = response.data?.data;

            if (!dungeon || typeof dungeon !== 'object') {
                throw new Error('Les données du donjon reçues sont invalides.');
            }

            if (requestId !== loadRequestId) {
                return false;
            }

            form.name = dungeon.name;
            form.requiredLevel = dungeon.required_level;
            form.goldMin = dungeon.gold_min;
            form.goldMax = dungeon.gold_max;
            form.description = dungeon.description;
            form.isActive = dungeon.is_active;
            form.imageUrl = dungeon.image_url || null;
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

            error.value = responseData?.message || requestError.message || 'Une erreur est survenue lors du chargement du donjon.';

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

        const name = form.name.trim();
        const description = form.description.trim();

        if (!name) {
            return 'Le nom du donjon est obligatoire.';
        }

        if (name.length > 100) {
            return 'Le nom du donjon ne peut pas dépasser 100 caractères.';
        }

        if (!Number.isInteger(form.requiredLevel) || form.requiredLevel < 1) {
            return 'Le niveau requis doit être un entier supérieur à zéro.';
        }

        if (!Number.isInteger(form.goldMin) || form.goldMin < 0 || form.goldMin > 4294967295) {
            return "L'or minimum doit être un entier positif ou nul.";
        }

        if (!Number.isInteger(form.goldMax) || form.goldMax < 0 || form.goldMax > 4294967295) {
            return "L'or maximum doit être un entier positif ou nul.";
        }

        if (form.goldMin > form.goldMax) {
            return "L'or minimum ne peut pas dépasser l'or maximum.";
        }

        if (!description) {
            return 'La description du donjon est obligatoire.';
        }

        if (description.length > 2000) {
            return 'La description ne peut pas dépasser 2 000 caractères.';
        }

        if (typeof form.isActive !== 'boolean') {
            return 'Le statut du donjon doit être sélectionné.';
        }

        if (imageFile.value && !['image/jpeg', 'image/png', 'image/webp'].includes(imageFile.value.type)) {
            return "L'image doit être au format JPEG, PNG ou WebP.";
        }

        if (imageFile.value && imageFile.value.size > 5 * 1024 * 1024) {
            return "L'image ne doit pas dépasser 5 Mo.";
        }

        return '';
    }

    async function updateDungeon(dungeonId) {

        if (isLoading.value || !isLoaded.value || isSubmitting.value) {
            return false;
        }

        clearMessages();

        const validationError = validateForm();

        if (validationError) {
            error.value = validationError;
            return false;
        }

        isSubmitting.value = true;

        try {

            const dungeonData = {
                name: form.name.trim(),
                required_level: form.requiredLevel,
                gold_min: form.goldMin,
                gold_max: form.goldMax,
                description: form.description.trim(),
                is_active: form.isActive
            };

            let response;

            if (imageFile.value) {

                const formData = new FormData();

                Object.entries(dungeonData).forEach(([field, value]) => {
                    formData.append(field, String(value));
                });

                formData.append('image', imageFile.value);

                response = await api.patch(`/dungeons/${encodeURIComponent(dungeonId)}`, formData);

            } else {
                response = await api.patch(`/dungeons/${encodeURIComponent(dungeonId)}`, dungeonData);
            }

            form.imageUrl = response.data?.data?.image_url ?? form.imageUrl;
            imageFile.value = null;

            clearImagePreview();

            if (imageInput.value) {
                imageInput.value.value = '';
            }

            success.value = response.data.message || 'Le donjon a été modifié avec succès.';

            return true;

        } catch (requestError) {

            const responseData = requestError.response?.data;
            const validationDetails = responseData?.data?.details;

            if (Array.isArray(validationDetails) && validationDetails.length > 0) {
                error.value = `${responseData.message}: ${validationDetails.map((detail) => detail.message).join(' ')}`;
            } else {
                error.value = responseData?.message || 'Une erreur est survenue lors de la modification du donjon.';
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
        loadDungeon,
        updateDungeon,
        clearMessages
    };
};
