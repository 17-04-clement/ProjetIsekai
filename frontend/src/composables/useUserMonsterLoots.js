import { ref } from 'vue';

import api from '@/services/api.js';

import { useAuth } from '@/composables/useAuth.js';

export function useUserMonsterLoots() {

    const { logout } = useAuth();

    const loots = ref([]);
    const loading = ref(false);
    const error = ref('');
    let requestId = 0;

    async function loadLoots(monsterId) {

        const currentRequestId = ++requestId;

        loots.value = [];
        loading.value = true;
        error.value = '';

        try {

            const response = await api.get(`/monsters/${encodeURIComponent(monsterId)}/loots`);

            const result = response.data?.data;

            if (!Array.isArray(result)) {
                throw new Error('La liste des butins du monstre reçue est invalide.');
            }

            if (currentRequestId !== requestId) {
                return;
            }

            loots.value = result;

        } catch (requestError) {

            if (currentRequestId !== requestId) {
                return;
            }

            error.value = requestError.response?.data?.message
                || requestError.message
                || 'Une erreur est survenue lors du chargement des butins du monstre.';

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
        loots,
        loading,
        error,
        loadLoots
    };
};
