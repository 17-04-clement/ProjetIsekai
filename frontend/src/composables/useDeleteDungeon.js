import { ref } from 'vue';

import api from '@/services/api';

export function useDeleteDungeon() {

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
        }
    }

    return {
        handleDeleteDungeon,
        isLoading,
        error
    }
};
