import { onMounted, ref } from 'vue';

import api from '@/services/api.js';

import { useAuth } from '@/composables/useAuth.js';

export function useAdminDungeons() {
    const { logout } = useAuth();

    const dungeons = ref([]);
    const loading = ref(true);
    const error = ref(null);

    async function loadDungeons() {

        loading.value = true;
        error.value = null;

        try {
            const response = await api.get('/dungeons/admin');

            if (!Array.isArray(response.data.data)) {
                throw new Error("La réponse de l’API des donjons n’est pas une liste valide.");
            }

            dungeons.value = response.data.data;

        } catch (requestError) {

            error.value = requestError;

            if (requestError.response?.status === 401) {
                await logout();
            }

        } finally {
            loading.value = false;
        }
    }

    onMounted(loadDungeons);

    return {
        dungeons,
        loading,
        error,
        loadDungeons
    };
}
