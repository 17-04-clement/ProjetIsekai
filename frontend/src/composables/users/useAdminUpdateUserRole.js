// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useAdminUpdateUserRole() {

    const isLoading = ref(false);
    const error = ref(null);

    const handleUpdateUserRole = async (userId, newRole) => {

        isLoading.value = true;
        error.value = null;

        try {

            const payload = typeof newRole === 'string' ? { role: newRole } : newRole;

            await api.patch(`/users/update-role/${userId}`, payload);

            return true;

        } catch (err) {

            error.value = err.response?.data?.message || err.message;

            return false;

        } finally {
            isLoading.value = false;
        };
    };

    return {
        handleUpdateUserRole,
        isLoading,
        error
    };
};
