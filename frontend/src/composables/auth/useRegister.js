// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { ref, computed, reactive, watch } from 'vue';

// Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
import { useRouter } from 'vue-router';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api';

// Importation de la fonction qui met à jour le token pour l'authentification.
import { setToken } from '@/composables/auth/useAuth.js';

// Importation de constantes du jeu
import { classesArmes } from '@/constants/isekaiGame.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useRegister() {
    
    const MAX_WORD_LENGTH = 30;

    const router = useRouter();

    const error_message = ref('');
    const showRegisterModal = ref(false);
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
        return classesArmes[form.classe] || [];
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

            router.replace('/dashboard')

            return true;

        } catch (err) {

            const details = err.response?.data?.data?.details;
            
            error_message.value = details?.length
                ? details.map((detail) => detail.message).join(' | ')
                : (err.response?.data?.message || "Erreur lors de l'inscription");

            return false;
        };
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
    };
};
