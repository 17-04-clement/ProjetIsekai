import { ref } from 'vue';

import api from '@/services/api.js';
import { useAuth } from '@/composables/useAuth.js';

export function useUpdateDungeonMonsterPosition() {
    const { logout } = useAuth();

    const isLoading = ref(false);
    const error = ref('');
    const successMessage = ref('');

    async function updatePosition(dungeonId, currentPosition, newPosition) {
        if (isLoading.value) {
            return false;
        }

        const parsedPosition = Number(newPosition);
        if (!Number.isInteger(parsedPosition) || parsedPosition < 1) {
            error.value = 'Sélectionnez une position valide.';
            return false;
        }

        isLoading.value = true;
        error.value = '';
        successMessage.value = '';

        try {
            const response = await api.patch(
                `/dungeons/${encodeURIComponent(dungeonId)}/monsters/${encodeURIComponent(currentPosition)}`,
                { new_position: parsedPosition }
            );
            successMessage.value = response.data?.message
                || 'La position du monstre a été mise à jour.';
            return true;
        } catch (requestError) {
            error.value = requestError.response?.data?.message
                || 'Une erreur est survenue lors de la modification de la position.';

            if (requestError.response?.status === 401) {
                await logout();
            }

            return false;
        } finally {
            isLoading.value = false;
        }
    }

    return {
        isLoading,
        error,
        successMessage,
        updatePosition
    };
}
