import { ref } from 'vue';

import api from '@/services/api.js';
import { useAuth } from '@/composables/useAuth.js';

export function useDeleteMonster() {
    const { logout } = useAuth();

    const isLoading = ref(false);
    const error = ref(null);

    const handleDeleteMonster = async (monsterId) => {

        isLoading.value = true;
        error.value = null;

        try {

            const response = await api.delete(`/monsters/${monsterId}`);
            return response.data?.message || 'Le monstre a été supprimé avec succès.';

        } catch (err) {
            error.value = err.response?.data?.message
                || 'Une erreur est survenue lors de la suppression du monstre.';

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
        handleDeleteMonster
    };
};
