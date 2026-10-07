import { ref, onMounted } from 'vue'

import api from '@/services/api'
import { useAuth } from '@/composables/useAuth.js'

export function useAllUsers() {

    const { logout } = useAuth()
    const users = ref(null)
    const loading = ref(true)

    async function loadUsers() {

        try {
            const response = await api.get('/users')

            users.value = response.data.data

            return users;

        } catch (error) {
            if (error.response?.status === 401) {
                await logout()
            }

            return null

        } finally {
            loading.value = false
        }
    }

    onMounted(() => {
        loadUsers()
    })

    return {
        users,
        loading,
        loadUsers
    }
};
