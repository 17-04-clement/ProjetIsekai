// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { reactive, ref } from 'vue'

// Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
import { useRouter } from 'vue-router';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api';

// Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useUserUpdateProfile() {

    const { logout } = useAuth();

    const router = useRouter();

    const error_message = ref('');
    const passwordSuccessMessage = ref('');
    const isChangingPassword = ref(false);
    const isProfileLoading = ref(false);
    const isProfileLoaded = ref(false);
    const form = reactive({
        lastname: '',
        firstname: '',
        email: '',
        password: '',
        age: '',
        story: '',
        gender: '',
        weapon: '',
        class_user: ''
    });
    const passwordForm = reactive({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const loadProfile = async () => {
        
        isProfileLoading.value = true;
        error_message.value = '';

        try {

            const response = await api.get('/me');
            const user = response.data?.data;

            if (!user || typeof user !== 'object') {
                throw new Error('Les données du profil reçues sont invalides.');
            }

            form.lastname = user.lastname || '';
            form.firstname = user.firstname || '';
            form.email = user.email || '';
            form.age = user.age || '';
            form.story = user.story || '';
            form.gender = user.gender || '';
            isProfileLoaded.value = true;

        } catch (requestError) {

            error_message.value = requestError.response?.data?.message || requestError.message || 'Impossible de charger votre profil.';

            if (requestError.response?.status === 401) {
                await logout();
            }

        } finally {
            isProfileLoading.value = false;
        };
    };

    const handleUpdateProfile = async () => {

        if (!isProfileLoaded.value || isProfileLoading.value) {
            return;
        }

        try {

            const updateData = {};

            for (const key in form) {
                if (form[key] !== '') {
                    updateData[key] = form[key];
                }
            }

            await api.patch('/me/update', updateData);

            router.push('/dashboard/profile');

        }
        catch (err) {

            if (err.response && err.response.status === 400) {
                error_message.value = "Erreur de validation des données.";
                return;
            }

            if (err.response && err.response.status === 409) {
                error_message.value = err.response.data?.message || "Cette adresse email est déjà utilisée par un autre aventurier, veuillez en choisir une autre valide.";
                return;
            }

            error_message.value = "Impossible de mettre à jour le profil.";
        };
    };

    const handleChangePassword = async () => {

        if (isChangingPassword.value) {
            return;
        }

        isChangingPassword.value = true;
        error_message.value = '';
        passwordSuccessMessage.value = '';

        try {

            await api.patch('/me/password', passwordForm);
            
            passwordForm.currentPassword = '';
            passwordForm.newPassword = '';
            passwordForm.confirmPassword = '';
            passwordSuccessMessage.value = 'Votre mot de passe a bien été modifié.';

        } catch (err) {

            if (err.response?.status === 401) {
                
                error_message.value = "Le mot de passe actuel est incorrect.";

                return;
            }

            if (err.response?.status === 400) {

                const details = err.response.data?.data?.details;

                error_message.value = details?.length
                    ? details.map((detail) => detail.message).join(' | ')
                    : "Les données du mot de passe sont invalides.";

                return;
            }

            error_message.value = "Impossible de mettre à jour le mot de passe.";

        } finally {
            isChangingPassword.value = false;
        };
    };

    return {
        form,
        passwordForm,
        error_message,
        passwordSuccessMessage,
        isChangingPassword,
        isProfileLoading,
        isProfileLoaded,
        loadProfile,
        handleUpdateProfile,
        handleChangePassword
    };
};
