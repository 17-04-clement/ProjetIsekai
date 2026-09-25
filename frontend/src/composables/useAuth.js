import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'

function readStoredToken() {
    return localStorage.getItem('token')
}

const token = ref(readStoredToken())
const isAuthenticated = computed(() => Boolean(token.value))

export function getToken() {
    return token.value
}

export function getTokenRole(tokenValue = token.value) {
    try {
        const encodedPayload = tokenValue.split('.')[1]
        const base64Payload = encodedPayload.replace(/-/g, '+').replace(/_/g, '/')
        const paddedPayload = base64Payload.padEnd(Math.ceil(base64Payload.length / 4) * 4, '=')

        return JSON.parse(atob(paddedPayload)).role ?? null
    } catch {
        return null
    }
}

export function setToken(newToken) {
    token.value = newToken
    localStorage.setItem('token', newToken)
}

export function clearToken() {
    token.value = null
    localStorage.removeItem('token')
}

export function useAuth() {
    const router = useRouter()

    async function logout() {
        clearToken()
        await router.push('/login')
    }

    return {
        token,
        isAuthenticated,
        setToken,
        clearToken,
        logout
    }
}
