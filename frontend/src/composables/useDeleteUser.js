import { ref } from 'vue';

import api from '@/services/api';

export function useDeleteUser() {

    const isLoading = ref(false);
    const error = ref(null);

    const handleDeleteUser = async (userId) => {

        isLoading.value = true;
        error.value = null;

        try {

            await api.delete(`/users/${userId}`);

            return true;

        } catch (err) {

            error.value = err;

            return false;

        } finally {

            isLoading.value = false;
        }
    }

    return {
        handleDeleteUser,
        isLoading,
        error
    }
};
