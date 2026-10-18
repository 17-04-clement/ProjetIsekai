import { reactive, ref } from 'vue';

import api from '@/services/api.js';

import { useAuth } from '@/composables/useAuth.js';

export function useUpdateDungeon() {

    const { logout } = useAuth();

    const form = reactive({
        name: '',
        requiredLevel: null,
        description: '',
        isActive: true
    });
    
    const error = ref('');
    const success = ref('');
    const isLoading = ref(false);
    const isLoaded = ref(false);
    const isSubmitting = ref(false);

    function clearMessages() {
        error.value = '';
        success.value = '';
    }

    let loadRequestId = 0;

    async function loadDungeon(dungeonId) {
        const requestId = ++loadRequestId;

        isLoading.value = true;
        isLoaded.value = false;
        clearMessages();

        try {
            const response = await api.get(`/dungeons/admin/${dungeonId}`);
            const dungeon = response.data?.data;

            if (!dungeon || typeof dungeon !== 'object') {
                throw new Error('Les données du donjon reçues sont invalides.');
            }

            if (requestId !== loadRequestId) {
                return false;
            }

            form.name = dungeon.name;
            form.requiredLevel = dungeon.required_level;
            form.description = dungeon.description;
            form.isActive = dungeon.is_active;
            isLoaded.value = true;

            return true;
        } catch (requestError) {
            if (requestId !== loadRequestId) {
                return false;
            }

            const responseData = requestError.response?.data;
            error.value = responseData?.message
                || requestError.message
                || 'Une erreur est survenue lors du chargement du donjon.';

            if (requestError.response?.status === 401) {
                await logout();
            }

            return false;
        } finally {
            if (requestId === loadRequestId) {
                isLoading.value = false;
            }
        }
    }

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

            const response = await api.patch(`/dungeons/${dungeonId}`, {
                name: form.name.trim(),
                required_level: form.requiredLevel,
                description: form.description.trim(),
                is_active: form.isActive
            });

            success.value = response.data.message || 'Le donjon a été modifié avec succès.';

            return true;

        } catch (requestError) {

            const responseData = requestError.response?.data;
            const validationDetails = responseData?.data?.details;

            if (Array.isArray(validationDetails) && validationDetails.length > 0) {
                error.value = `${responseData.message}: ${validationDetails.map((detail) => detail.message).join(' ')}`;
            } else {
                error.value = responseData?.message
                    || 'Une erreur est survenue lors de la modification du donjon.';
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
        isLoading,
        isLoaded,
        isSubmitting,
        loadDungeon,
        updateDungeon,
        clearMessages
    };
}
