// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api';

export function useAdminDeleteDungeon() {

    const isLoading = ref(false);
    const error = ref(null);

    const handleDeleteDungeon = async (dungeonId) => {

        isLoading.value = true;
        error.value = null;

        try {

            await api.delete(`/dungeons/${dungeonId}`);

            return true;

        } catch (err) {

            error.value = err;

            return false;

        } finally {

            isLoading.value = false;
        };
    };

    return {
        handleDeleteDungeon,
        isLoading,
        error
    };
};
