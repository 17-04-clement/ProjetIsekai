import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

import api from '@/services/api'

export function useCurrentUser() {

    const router = useRouter()
    const user = ref(null)
    const loading = ref(true)

    async function loadUser() {

        try {
            const response = await api.get('/me')
            
            user.value = response.data.user
            
            return response.data.user

        } catch (error) {

            localStorage.removeItem('token')

            await router.push('/login')

            return null

        } finally {
            loading.value = false
        }
    }

    function logout() {
        localStorage.removeItem('token')
        router.push('/login')
    }

    onMounted(() => {
        loadUser()
    })

    return {
        user,
        loading,
        loadUser,
        logout
    }
}
