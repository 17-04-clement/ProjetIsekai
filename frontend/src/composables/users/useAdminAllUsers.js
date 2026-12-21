// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref, onMounted } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api';

// Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useAdminAllUsers() {

    const { logout } = useAuth();

    const users = ref([]);
    const loading = ref(true);
    const error = ref(null);

    async function loadUsers() {

        loading.value = true;
        error.value = null;

        try {

            const response = await api.get('/users');

            if (!Array.isArray(response.data.data)) {
                throw new Error("La réponse de l’API des utilisateurs n’est pas une liste valide.");
            }

            users.value = response.data.data;

        } catch (requestError) {

            error.value = requestError;

            if (requestError.response?.status === 401) {
                await logout()
            }

        } finally {
            loading.value = false;
        };
    };

    onMounted(loadUsers);

    return {
        users,
        loading,
        error,
        loadUsers
    };
};
