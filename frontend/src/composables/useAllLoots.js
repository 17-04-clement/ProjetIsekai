import { onMounted, ref } from 'vue';

import api from '@/services/api.js';
import { useAuth } from '@/composables/useAuth.js';

export function useAllLoots() {
    const { logout } = useAuth();

    const loots = ref([]);
    const loading = ref(true);
    const error = ref(null);

    async function loadLoots() {
        loading.value = true;
        error.value = null;

        try {
            const response = await api.get('/loots');

            if (!Array.isArray(response.data.data)) {
                throw new Error("La réponse de l’API des loots n’est pas une liste valide.");
            }

            loots.value = response.data.data;
        } catch (requestError) {
            error.value = requestError;

            if (requestError.response?.status === 401) {
                await logout();
            }
        } finally {
            loading.value = false;
        }
    }

    onMounted(loadLoots);

    return {
        loots,
        loading,
        error,
        loadLoots
    };
}
