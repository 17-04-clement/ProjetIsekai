// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref, reactive } from 'vue';

// Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
import { useRouter } from 'vue-router';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api';

// Importation de la fonction qui met à jour le token pour l'authentification.
import { setToken } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useLogin() {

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

            const token = response.data.data.token;

            setToken(token);

            router.replace('/dashboard');

        } catch (err) {

            const passwordError = err.response?.data?.data?.details?.find((detail) => detail.field === "password");

            if (passwordError) {
                error_message.value = passwordError.message;
                return;
            }

            if (err.response && err.response.status === 401) {
                error_message.value = "Email ou mot de passe incorrect.";
                return;
            }

            error_message.value = err.response?.data?.message || "Erreur serveur, réessayez plus tard.";
        }
    };

    function clearErrorMessage(){
        error_message.value = '';
    };

    function resetForm() {
        form.email = '';
        form.motdepasse = '';
    };

    return {
        form,
        error_message,
        handleLogin,
        resetForm,
        clearErrorMessage
    };
};
