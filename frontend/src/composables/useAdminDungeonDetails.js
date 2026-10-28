import { ref } from 'vue';

import api from '@/services/api.js';

import { useAuth } from '@/composables/useAuth.js';

export function useAdminDungeonDetails() {

    const { logout } = useAuth();

    const dungeon = ref(null);
    const loading = ref(false);
    const error = ref('');
    let requestId = 0;

    async function loadDungeon(dungeonId) {
        
        const currentRequestId = ++requestId;

        dungeon.value = null;
        loading.value = true;
        error.value = '';

        try {

            const response = await api.get(`/dungeons/admin/${encodeURIComponent(dungeonId)}`);

            const result = response.data?.data;

            if (!result || typeof result !== 'object') {
                throw new Error('Les données du donjon reçues sont invalides.');
            }

            if (currentRequestId !== requestId) {
                return;
            }

            dungeon.value = result;

        } catch (requestError) {
            
            if (currentRequestId !== requestId) {
                return;
            }

            error.value = requestError.response?.data?.message
                || requestError.message
                || 'Une erreur est survenue lors du chargement du donjon.';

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
        dungeon,
        loading,
        error,
        loadDungeon
    };
};
