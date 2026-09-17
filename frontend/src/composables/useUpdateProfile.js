import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router';

import api from '@/services/api';

export function useUpdateProfile(formRef) {

    const router = useRouter();
    const error_message = ref('');

    const form = reactive({
        lastname: '',
        firstname: '',
        email: '',
        password: '',
        age: '',
        story: '',
        sex: '',
        weapon: '',
        class_user: ''
    });

    const passwordForm = reactive({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    onMounted(async () => {

        const response = await api.get('/me');
        const user = response.data.user;

        form.lastname = user.lastname || '';
        form.firstname = user.firstname || '';
        form.email = user.email || '';
        form.age = user.age || '';
        form.story = user.story || '';
        form.sex = user.sex || '';

    })

    const handleUpdateProfile = async () => {

        try {

            // On crée un objet PATCH avec les champs non vides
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
                error_message.value = "Cette adresse email est déjà utilisée par un autre aventurier, veuillez en choisir une autre valide.";
                return;
            }

            error_message.value = "Impossible de mettre à jour le profil.";
        }
    }

    const handleChangePassword = async () => {

        try {

            await api.patch('/me/password', passwordForm);
            
            passwordForm.currentPassword = '';
            passwordForm.newPassword = '';
            passwordForm.confirmPassword = '';
            error_message.value = '';

            router.push('/dashboard/profile');

        } catch (err) {

            if (err.response?.status === 401) {
                
                error_message.value = "Le mot de passe actuel est incorrect.";

                return;
            }

            if (err.response?.status === 400) {

                const details = err.response.data?.details;

                error_message.value = details?.length
                    ? details.map((detail) => detail.message).join(' | ')
                    : "Les données du mot de passe sont invalides.";

                return;
            }

            error_message.value = "Impossible de mettre à jour le mot de passe.";
        }
    };

    return {
        form,
        passwordForm,
        formRef,
        error_message,
        handleUpdateProfile,
        handleChangePassword
    }
};
