import { ref, onMounted } from 'vue'

import api from '@/services/api'
import { useAuth } from '@/composables/useAuth.js'

export function useCurrentUser() {

    const { logout } = useAuth()
    const user = ref(null)
    const loading = ref(true)
    const error = ref(null)

    async function loadUser() {
        loading.value = true

        try {
            const response = await api.get('/me')
            user.value = response.data.data
            error.value = null
            return user.value

        } catch (requestError) {
            error.value = requestError

            if (requestError.response?.status === 401) {
                await logout()
            }

            return null

        } finally {
            loading.value = false
        }
    }

    onMounted(() => {
        loadUser()
    })

    return {
        user,
        loading,
        error,
        loadUser,
    }
};
