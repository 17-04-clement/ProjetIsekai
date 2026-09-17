import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router';

import api from '@/services/api'

export function useAllUsers() {

    const router = useRouter()
    const users = ref(null)
    const loading = ref(true)

    async function loadUsers() {

        try {
            const response = await api.get('/users')

            users.value = response.data

            return users;

        } catch (error) {

            localStorage.removeItem('token')

            await router.push('/login')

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
