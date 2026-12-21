// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { onBeforeUnmount, reactive, ref, useTemplateRef } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de constante.
const dungeonIdPattern = /^[a-z0-9]+(?:_[a-z0-9]+)*$/;

export function useAdminCreateDungeon() {

    const { logout } = useAuth();

    const error = ref('');
    const success = ref('');
    const isSubmitting = ref(false);
    const imageFile = ref(null);
    const imageInput = useTemplateRef('imageInput');
    const imagePreviewUrl = ref('');
    const form = reactive({
        id: '',
        name: '',
        requiredLevel: null,
        goldMin: 0,
        goldMax: 0,
        description: ''
    });

    function clearImagePreview() {
        if (imagePreviewUrl.value) {
            URL.revokeObjectURL(imagePreviewUrl.value);
            imagePreviewUrl.value = '';
        }
    };

    function resetForm() {

        form.id = '';
        form.name = '';
        form.requiredLevel = null;
        form.goldMin = 0;
        form.goldMax = 0;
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
    }

    function validateForm() {

        const id = form.id.trim();
        const name = form.name.trim();
        const description = form.description.trim();

        if (!id) {
            return "L'identifiant est obligatoire.";
        }

        if (id.length > 64) {
            return "L'identifiant ne peut pas dépasser 64 caractères.";
        }

        if (!dungeonIdPattern.test(id)) {
            return "L'identifiant doit contenir uniquement des minuscules, des chiffres et des tirets bas.";
        }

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

        if (!imageFile.value) {
            return "L'image du donjon est obligatoire.";
        }

        if (!['image/jpeg', 'image/png', 'image/webp'].includes(imageFile.value.type)) {
            return "L'image doit être au format JPEG, PNG ou WebP.";
        }

        if (imageFile.value.size > 5 * 1024 * 1024) {
            return "L'image ne doit pas dépasser 5 Mo.";
        }

        return '';
    };

    async function createDungeon() {

        if (isSubmitting.value) {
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

            const dungeonData = new FormData();

            dungeonData.append('id', form.id.trim());
            dungeonData.append('name', form.name.trim());
            dungeonData.append('required_level', String(form.requiredLevel));
            dungeonData.append('gold_min', String(form.goldMin));
            dungeonData.append('gold_max', String(form.goldMax));
            dungeonData.append('description', form.description.trim());
            dungeonData.append('image', imageFile.value);

            const response = await api.post('/dungeons', dungeonData);

            success.value = response.data.message || 'Le donjon a été créé avec succès.';

            resetForm();

            return true;

        } catch (requestError) {

            const responseData = requestError.response?.data;
            const validationDetails = responseData?.data?.details;

            if (Array.isArray(validationDetails) && validationDetails.length > 0) {
                error.value = `${responseData.message}: ${validationDetails.map((detail) => detail.message).join(' ')}`;
            } else {
                error.value = responseData?.message || 'Une erreur est survenue lors de la création du donjon.';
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
        createDungeon,
        clearMessages
    };
};
