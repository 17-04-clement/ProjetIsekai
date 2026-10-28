import { ref } from 'vue';

import api from '@/services/api.js';
import { useAuth } from '@/composables/useAuth.js';

export function useAdminUserDetails() {
    const { logout } = useAuth();

    const user = ref(null);
    const loading = ref(false);
    const error = ref('');
    let requestId = 0;

    async function loadUser(userId) {
        const currentRequestId = ++requestId;

        user.value = null;
        loading.value = true;
        error.value = '';

        try {
            const response = await api.get(`/users/${encodeURIComponent(userId)}`);
            const result = response.data?.data;

            if (!result || typeof result !== 'object') {
                throw new Error('Les données de l’utilisateur reçues sont invalides.');
            }

            if (currentRequestId !== requestId) {
                return;
            }

            user.value = result;
        } catch (requestError) {
            if (currentRequestId !== requestId) {
                return;
            }

            error.value = requestError.response?.data?.message
                || requestError.message
                || 'Une erreur est survenue lors du chargement de l’utilisateur.';

            if (requestError.response?.status === 401) {
                await logout();
            }
        } finally {
            if (currentRequestId === requestId) {
                loading.value = false;
            }
        }
    }

    return {
        user,
        loading,
        error,
        loadUser
    };
}
