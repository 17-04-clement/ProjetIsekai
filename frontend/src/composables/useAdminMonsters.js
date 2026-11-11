import { onMounted, ref } from 'vue';

import api from '@/services/api.js';

import { useAuth } from '@/composables/useAuth.js';

export function useAdminMonsters() {

    const { logout } = useAuth();

    const monsters = ref([]);
    const loading = ref(true);
    const error = ref(null);

    async function loadMonsters() {
        
        loading.value = true;
        error.value = null;

        try {

            const response = await api.get('/monsters/admin');

            if (!Array.isArray(response.data?.data)) {
                throw new Error('La réponse de l’API des monstres est invalide.');
            }

            monsters.value = response.data.data;

        } catch (requestError) {

            error.value = requestError;

            if (requestError.response?.status === 401) {
                await logout();
            }

        } finally {
            loading.value = false;
        }
    };

    onMounted(loadMonsters);

    return {
        monsters,
        loading,
        error,
        loadMonsters
    };
};
