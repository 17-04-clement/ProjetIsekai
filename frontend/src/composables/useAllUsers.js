import { ref, onMounted } from 'vue'

import api from '@/services/api'

import { useAuth } from '@/composables/useAuth.js'

export function useAllUsers() {

    const { logout } = useAuth()

    const users = ref([])
    const loading = ref(true)
    const error = ref(null);

    async function loadUsers() {

        loading.value = true;
        error.value = null;

        try {
            const response = await api.get('/users')

            if (!Array.isArray(response.data.data)) {
                throw new Error("La réponse de l’API des utilisateurs n’est pas une liste valide.");
            }

            users.value = response.data.data

        } catch (requestError) {

            error.value = requestError;

            if (requestError.response?.status === 401) {
                await logout()
            }

        } finally {
            loading.value = false
        }
    }

    onMounted(loadUsers);

    return {
        users,
        loading,
        error,
        loadUsers
    }
};
