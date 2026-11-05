import { ref } from 'vue';

import api from '@/services/api.js';

import { useAuth } from '@/composables/useAuth.js';

export function useMonsterDetails() {

    const { logout } = useAuth();

    const monster = ref(null);
    const loading = ref(false);
    const error = ref('');
    let requestId = 0;

    async function loadMonster(monsterId) {

        const currentRequestId = ++requestId;

        monster.value = null;
        loading.value = true;
        error.value = '';

        try {

            const response = await api.get(`/monsters/${encodeURIComponent(monsterId)}`);

            const result = response.data?.data;

            if (!result || typeof result !== 'object') {
                throw new Error('Les données du monstre reçues sont invalides.');
            }

            if (currentRequestId !== requestId) {
                return;
            }

            monster.value = result;

        } catch (requestError) {

            if (currentRequestId !== requestId) {
                return;
            }

            error.value = requestError.response?.data?.message
                || requestError.message
                || 'Une erreur est survenue lors du chargement du monstre.';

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
        monster,
        loading,
        error,
        loadMonster
    };
}
