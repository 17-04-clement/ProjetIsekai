import { ref, computed, reactive, watch } from 'vue'
import { useRouter } from 'vue-router';

import api from '@/services/api';

import { useAuth } from '@/composables/useAuth.js';

import { classesArmes } from '@/constants/isekaiGame.js'

export function useRegister() {

    const router = useRouter();

    const { setToken } = useAuth();

    const error_message = ref('');
    const showRegisterModal = ref(false);

    const MAX_WORD_LENGTH = 30;

    const form = reactive({
        nom: '',
        prenom: '',
        email: '',
        motdepasse: '',
        confirmMotdepasse: '',
        genre: 'masculin',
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
        gender: form.genre,
        weapon: form.arme,
        class_user: form.classe
    });

    const handleSubmit = () => {
        error_message.value = '';
        showRegisterModal.value = true;
    };

    const handleRegister = async () => {

        if (form.motdepasse !== form.confirmMotdepasse) {
            error_message.value = "Les mots de passe ne correspondent pas.";
            return false;
        }

        try {

            const registration = await api.post('/users', getUserPayload());

            setToken(registration.data.data.token);

            router.push('/dashboard');

            return true;

        } catch (err) {

            const details = err.response?.data?.data?.details;
            
            error_message.value = details?.length
                ? details.map((detail) => detail.message).join(' | ')
                : (err.response?.data?.message || "Erreur lors de l'inscription");

            return false;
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
        form.genre = 'masculin';
        form.age = '';
        form.histoire = '';
        form.arme = '';
        form.classe = 'guerrier';
    }

    return {
        form,
        showRegisterModal,
        armesDisponibles,
        error_message,
        handleRegister,
        handleSubmit,
        handleHistoryInput,
        clearErrorMessage,
        resetForm,
    }
};
