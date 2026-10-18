import { reactive, ref } from 'vue';

import api from '@/services/api.js';

import { useAuth } from '@/composables/useAuth.js';

const dungeonIdPattern = /^[a-z0-9]+(?:_[a-z0-9]+)*$/;

export function useCreateDungeon() {

    const { logout } = useAuth();

    const form = reactive({
        id: '',
        name: '',
        requiredLevel: null,
        description: '',
        isActive: true
    });

    const error = ref('');
    const success = ref('');
    const isSubmitting = ref(false);

    function resetForm() {
        form.id = '';
        form.name = '';
        form.requiredLevel = null;
        form.description = '';
        form.isActive = true;
    }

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

        if (!description) {
            return 'La description du donjon est obligatoire.';
        }

        if (description.length > 2000) {
            return 'La description ne peut pas dépasser 2 000 caractères.';
        }

        if (typeof form.isActive !== 'boolean') {
            return 'Le statut du donjon doit être sélectionné.';
        }

        return '';
    }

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

            const response = await api.post('/dungeons', {
                id: form.id.trim(),
                name: form.name.trim(),
                required_level: form.requiredLevel,
                description: form.description.trim(),
                is_active: form.isActive
            });

            success.value = response.data.message || 'Le donjon a été créé avec succès.';

            resetForm();

            return true;

        } catch (requestError) {

            const responseData = requestError.response?.data;
            const validationDetails = responseData?.data?.details;

            if (Array.isArray(validationDetails) && validationDetails.length > 0) {
                error.value = `${responseData.message}: ${validationDetails.map((detail) => detail.message).join(' ')}`;
            } else {
                error.value = responseData?.message
                    || 'Une erreur est survenue lors de la création du donjon.';
            }

            if (requestError.response?.status === 401) {
                await logout();
            }

            return false;

        } finally {
            isSubmitting.value = false;
        }
    }

    return {
        form,
        error,
        success,
        isSubmitting,
        createDungeon,
        clearMessages
    };
}
