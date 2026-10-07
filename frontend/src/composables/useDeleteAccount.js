import { ref } from 'vue';

import api from '@/services/api';

export function useDeleteAccount() {

    const isLoading = ref(false);
    const error = ref('');

    const handleDeleteAccount = async (password) => {
        isLoading.value = true;
        error.value = '';

        try {
            await api.delete('/me/delete', { data: { password } });
            return true;
        } catch (requestError) {
            const validationMessage = requestError.response?.data?.data?.details
                ?.find((detail) => detail.field === 'password')?.message;

            error.value = validationMessage
                || requestError.response?.data?.message
                || 'Une erreur est survenue lors de la suppression du compte.';
            return false;
        } finally {
            isLoading.value = false;
        }
    };

    return {
        handleDeleteAccount,
        isLoading,
        error
    };
};
