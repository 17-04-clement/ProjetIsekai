import { onMounted, ref } from 'vue';

import api from '@/services/api.js';
import { useAuth } from '@/composables/useAuth.js';

export function useAllMonsters() {
    const { logout } = useAuth();

    const monsters = ref([]);
    const loading = ref(true);
    const error = ref(null);

    async function loadMonsters() {
        loading.value = true;
        error.value = null;

        try {
            const response = await api.get('/monsters');

            if (!Array.isArray(response.data.data)) {
                throw new Error("La réponse de l’API des monstres n’est pas une liste valide.");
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
    }

    onMounted(loadMonsters);

    return {
        monsters,
        loading,
        error,
        loadMonsters
    };
}
