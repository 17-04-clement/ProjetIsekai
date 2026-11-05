import { ref } from 'vue';

import api from '@/services/api.js';

import { useAuth } from '@/composables/useAuth.js';

export function useAdminLootDetails() {

    const { logout } = useAuth();

    const loot = ref(null);
    const loading = ref(false);
    const error = ref('');
    let requestId = 0;

    async function loadLoot(lootId) {

        const currentRequestId = ++requestId;

        loot.value = null;
        loading.value = true;
        error.value = '';

        try {

            const response = await api.get(`/loots/${encodeURIComponent(lootId)}`);

            const result = response.data?.data;

            if (!result || typeof result !== 'object') {
                throw new Error('Les données du loot reçues sont invalides.');
            }

            if (currentRequestId !== requestId) {
                return;
            }

            loot.value = result;
            
        } catch (requestError) {

            if (currentRequestId !== requestId) {
                return;
            }

            error.value = requestError.response?.data?.message
                || requestError.message
                || 'Une erreur est survenue lors du chargement du loot.';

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
        loot,
        loading,
        error,
        loadLoot
    };
}
