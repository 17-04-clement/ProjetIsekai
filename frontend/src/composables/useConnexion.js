import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router';

export function useConnexion(formRef) {

    const router = useRouter();

    const error_message = ref('');

    const form = reactive({
        email: '',
        motdepasse: '',
    });

    const handleLogin = () => {

        if (!formRef.value.checkValidity()) {
            formRef.value.reportValidity();
            return;
        }

        const utilisateursInscrit = JSON.parse(localStorage.getItem("utilisateursInscrit")) || [];
        const user = utilisateursInscrit.find((utilisateur) => utilisateur.adresse_magique === form.email);

        if (!user) {
            error_message.value = 'Email ou mot de passe incorrect.';
            return;
        }

        if (user.motdepasse !== btoa(form.motdepasse)) {
            error_message.value = 'Email ou mot de passe incorrect.';
            return;
        }

        localStorage.setItem('utilisateurConnecte', JSON.stringify(user));
        router.push('/profile');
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