import { classesArmes } from '@/constants/isekaiGame.js'
import api from '@/services/api';

import { useRouter } from 'vue-router';
import { ref, computed, reactive, watch } from 'vue'

export function useInscription(formRef) {

    const router = useRouter();

    const error_message = ref('');
    const showModalInscription = ref(false);
    const MAX_WORD_LENGTH = 30;

    const form = reactive({
        nom: '',
        prenom: '',
        email: '',
        motdepasse: '',
        confirmMotdepasse: '',
        sexe: 'masculin',
        age: '',
        histoire: '',
        arme: '',
        classe: 'guerrier',
    });

    const armesDisponibles = computed(() => {
        return classesArmes[form.classe] || []
    });

    // Réinitialiser l'arme quand la classe change
    watch(() => form.classe, () => {
        form.arme = '';
    });

    function handleHistoryInput(event) {
        
        const value = event.target.value;
        const words = value.split(/(\s+)/);

        const truncated = words.map((segment) => {

            if (!segment.trim()) {
                return segment;
            }
            return segment.length > MAX_WORD_LENGTH ? segment.slice(0, MAX_WORD_LENGTH) : segment;
    
        }).join('');

        if (truncated !== value) {
            form.histoire = truncated;
        }
    }

    const getUserPayload = () => ({
        lastname: form.nom,
        firstname: form.prenom,
        email: form.email.trim(),
        password: form.motdepasse,
        age: form.age,
        story: form.histoire,
        sex: form.sexe,
        weapon: form.arme,
        class_user: form.classe
    });

    const handleSubmit = () => {

        if (!formRef.value.checkValidity()) {
            formRef.value.reportValidity();
            return;
        }

        if (form.motdepasse !== form.confirmMotdepasse) {
            error_message.value = "Les mots de passe ne correspondent pas.";
            return;
        }

        showModalInscription.value = true;
    };

    const handleRegister = async () => {
        try {
            const registration = await api.post('/users', getUserPayload());
            localStorage.setItem('token', registration.data.token);
            router.push('/dashboard');
        } catch (err) {
            const details = err.response?.data?.details;
            error_message.value = details?.length
                ? details.map((detail) => `${detail.field}: ${detail.message}`).join(' | ')
                : (err.response?.data?.error || "Erreur lors de l'inscription");
        }
    };

    function clearErrorMessage(){
        error_message.value = '';
    };

    function resetForm() {
        form.nom = '';
        form.prenom = '';
        form.email = '';
        form.motdepasse = '';
        form.confirmMotdepasse = '';
        form.sexe = 'masculin';
        form.age = '';
        form.histoire = '';
        form.arme = '';
        form.classe = 'guerrier';
    }

    return {
        form,
        formRef,
        showModalInscription,
        armesDisponibles,
        error_message,
        handleRegister,
        handleSubmit,
        handleHistoryInput,
        clearErrorMessage,
        resetForm,
    }
};
