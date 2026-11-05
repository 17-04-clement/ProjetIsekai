import { ref } from 'vue';

import api from '@/services/api.js';
import { useAuth } from '@/composables/useAuth.js';

export function useDeleteLoot() {
    const { logout } = useAuth();

    const isLoading = ref(false);
    const error = ref(null);

    const handleDeleteLoot = async (lootId) => {

        isLoading.value = true;
        error.value = null;

        try {

            await api.delete(`/loots/${lootId}`);

            return true;

        } catch (err) {
            error.value = err.response?.data?.message
                || 'Une erreur est survenue lors de la suppression du loot.';

            if (err.response?.status === 401) {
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
        handleDeleteLoot
    };

};
