import { ref } from 'vue';

import api from '@/services/api';

export function useUpdateUserRole() {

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
        }
    }

    return {
        handleUpdateUserRole,
        isLoading,
        error
    }
};
