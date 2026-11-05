import { ref } from 'vue';

import api from '@/services/api.js';

import { useAuth } from '@/composables/useAuth.js';

export function useUserDungeonMonsters() {

    const { logout } = useAuth();

    const monsters = ref([]);
    const loading = ref(false);
    const error = ref('');
    let requestId = 0;

    async function loadMonsters(dungeonId) {

        const currentRequestId = ++requestId;

        monsters.value = [];
        loading.value = true;
        error.value = '';

        try {
            
            const response = await api.get(`/dungeons/${encodeURIComponent(dungeonId)}/monsters`);

            const result = response.data?.data;

            if (!Array.isArray(result)) {
                throw new Error('La liste des monstres du donjon reçue est invalide.');
            }

            if (currentRequestId !== requestId) {
                return;
            }

            monsters.value = result;

        } catch (requestError) {

            if (currentRequestId !== requestId) {
                return;
            }

            error.value = requestError.response?.data?.message
                || requestError.message
                || 'Une erreur est survenue lors du chargement des monstres du donjon.';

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
        monsters,
        loading,
        error,
        loadMonsters
    };
};
