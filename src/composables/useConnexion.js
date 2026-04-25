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
            //formRef.value.reportValidity();
            return;
        }

        let cachedUser = null;

        const loadUser = () => {
            if (!cachedUser) {
                const storedData = localStorage.getItem("myForm");
                cachedUser = storedData ? JSON.parse(storedData) : null;
            }
            return cachedUser;
        };

        const data = loadUser();

        if (data) {
            const { adresse_magique, motdepasse } = data;

            if (form.email === adresse_magique && form.motdepasse === motdepasse) {
                router.push('/profile');
            } else {
                error_message.value = 'Email ou mot de passe incorrect.';
            }
        }
    };

    function resetForm() {
        form.email = '';
        form.motdepasse = '';
    }

    return {
        form,
        formRef,
        handleLogin,
        resetForm,
        error_message
    };
}