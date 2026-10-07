import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router';

import api from '@/services/api';

import { useAuth } from '@/composables/useAuth.js';

export function useLogin() {

    const router = useRouter();

    const { setToken } = useAuth();

    const error_message = ref('');
    
    const form = reactive({
        email: '',
        motdepasse: '',
    });

    const handleLogin = async () => {

        try {
            
            const response = await api.post('/users/login', {
                email: form.email,
                password: form.motdepasse
            });

            const token = response.data.data.token;

            setToken(token);

            router.push('/dashboard');

        } catch (err) {

            const passwordError = err.response?.data?.data?.details?.find(
                (detail) => detail.field === "password"
            );

            if (passwordError) {
                error_message.value = passwordError.message;
                return;
            }

            if (err.response && err.response.status === 401) {
                error_message.value = "Email ou mot de passe incorrect.";
                return;
            }

            error_message.value = err.response?.data?.message
                || "Erreur serveur, réessayez plus tard.";
        }
    };

    function clearErrorMessage(){
        error_message.value = '';
    };

    function resetForm() {
        form.email = '';
        form.motdepasse = '';
    }

    return {
        form,
        error_message,
        handleLogin,
        resetForm,
        clearErrorMessage
    };
};
