import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router';
import api from '@/services/api';

export function useConnexion(formRef) {

    const router = useRouter();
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

            const token = response.data.token;

            // Stokage du token dans le localstorage pour l'instant
            localStorage.setItem('token', token);

            router.push('/dashboard');

        } catch (err) {

            if (err.response && err.response.status === 401) {
                error_message.value = "Email ou mot de passe incorrect.";
                return;
            }

            error_message.value = "Erreur serveur, réessayez plus tard.";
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
        formRef,
        error_message,
        handleLogin,
        resetForm,
        clearErrorMessage
    };
}