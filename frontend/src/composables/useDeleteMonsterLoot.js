import { ref } from 'vue';

import api from '@/services/api.js';

import { useAuth } from '@/composables/useAuth.js';

export function useDeleteMonsterLoot() {

    const { logout } = useAuth();

    const isLoading = ref(false);
    const error = ref('');
    const successMessage = ref('');

    async function deleteMonsterLoot(monsterId, lootId) {

        if (isLoading.value) {
            return false;
        }

        isLoading.value = true;
        error.value = '';
        successMessage.value = '';

        try {
            const response = await api.delete(`/monsters/${encodeURIComponent(monsterId)}/loots/${encodeURIComponent(lootId)}`);
            
            successMessage.value = response.data?.message || 'Le butin a été retiré du monstre.';
            
            return true;

        } catch (requestError) {

            error.value = requestError.response?.data?.message
                || 'Une erreur est survenue lors du retrait du butin.';

            if (requestError.response?.status === 401) {
                await logout();
            }

            return false;

        } finally {
            isLoading.value = false;
        }
    };

    return {
        isLoading,
        error,
        successMessage,
        deleteMonsterLoot
    };
};
