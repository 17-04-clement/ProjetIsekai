// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { onMounted, ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useAdminAllDungeons() {
    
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
        };
    };

    onMounted(loadDungeons);

    return {
        dungeons,
        loading,
        error,
        loadDungeons
    };
};
