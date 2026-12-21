// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref, reactive } from "vue";

// Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
import { useRoute, useRouter } from "vue-router";

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useUserResetPassword() {

    const route = useRoute();
    const router = useRouter();

    const token = route.params.token;

    const form = reactive({
        password: '',
        passwordConfirmation: '',
    });

    const message = ref("");
    const error = ref("");

    const loading = ref(false);

    const handleResetPassword = async () => {

        message.value = "";
        error.value = "";

        if (form.password !== form.passwordConfirmation) {
            error.value = "Les mots de passe ne correspondent pas, reéssayer...";
            return;
        }

        loading.value = true;

        try {

            const response = await api.post('/password/reset-password', {
                token,
                newPassword: form.password
            });

            message.value = response.data.message;
            form.password = "";
            form.passwordConfirmation = "";

            setTimeout(() => {
                router.replace('/login');
            }, 2000);

        } catch (err) {

            const passwordError = err.response?.data?.data?.details?.find(
                (detail) => detail.field === "newPassword"
            );

            error.value = passwordError?.message || err.response?.data?.message || "Une erreur est survenue";

        } finally {
            loading.value = false;
        };
    };

    function clearErrorMessage() {
        error.value = '';
    };

    return {
        form,
        message,
        error,
        loading,
        handleResetPassword,
        clearErrorMessage
    };  
};
