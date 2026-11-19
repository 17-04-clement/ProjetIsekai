// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { computed, ref } from 'vue';

// Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
import { useRouter } from 'vue-router';

function readStoredToken() {
    return localStorage.getItem('token');
};

// Déclaration de la/des variable(s) réactives utilisée(s) dans le composable.
const token = ref(readStoredToken());
const isAuthenticated = computed(() => Boolean(token.value));

// Définition des fonctions utilisées par le composable et des composants.
export function getToken() {
    return token.value;
};

export function getTokenRole(tokenValue = token.value) {

    try {

        const encodedPayload = tokenValue.split('.')[1];
        const base64Payload = encodedPayload.replace(/-/g, '+').replace(/_/g, '/');
        const paddedPayload = base64Payload.padEnd(Math.ceil(base64Payload.length / 4) * 4, '=');

        return JSON.parse(atob(paddedPayload)).role ?? null;

    } catch {
        return null;
    }
};

export function setToken(newToken) {
    token.value = newToken;
    localStorage.setItem('token', newToken);
};

export function clearToken() {
    token.value = null;
    localStorage.removeItem('token');
};

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useAuth() {

    const router = useRouter();

    async function logout() {
        clearToken();
        await router.replace({ name: 'login' });
    }

    return {
        token,
        isAuthenticated,
        logout
    };
};
