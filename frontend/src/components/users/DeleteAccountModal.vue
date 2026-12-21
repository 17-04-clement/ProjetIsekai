<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref, watch } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRouter } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { clearToken } from '@/composables/auth/useAuth.js';
    import { useUserDeleteAccount } from '@/composables/profile/useUserDeleteAccount.js';

    // Importation du composant de la base d'une modale.
    import BaseModal from '@/components/BaseModal.vue';

    // Définition du/des propriété(s) reçue(s) par le composant
    const props = defineProps({
        visible: Boolean
    });

    // Définition du/des événement(s) émis par le composant
    const emit = defineEmits(['close']);

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const router = useRouter();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        handleDeleteAccount,
        isLoading,
        error
    } = useUserDeleteAccount();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const password = ref('');
    const showUserPassword = ref(false);
    const isDeleted = ref(false);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function handleClose() {

        if (isLoading.value || isDeleted.value) {
            return;
        }

        password.value = '';
        error.value = '';

        emit('close');
    }

    function clearError() {
        error.value = '';
    }

    async function handleSubmit() {

        const success = await handleDeleteAccount(password.value);

        if (success) {
            password.value = '';
            isDeleted.value = true;
            clearToken();

            setTimeout(() => {
                router.replace({ name: 'login' });
            }, 2000);
        }
    }

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(() => props.visible, (visible) => {
        if (visible) {
            password.value = '';
            showUserPassword.value = false;
            isDeleted.value = false;
            error.value = '';
        }
    });

</script>

<template>

    <BaseModal
        :visible="visible"
        :title="isDeleted ? 'Compte supprimé' : 'Supprimer votre compte ?'"
        :close-label="isDeleted ? 'Retourner à la connexion' : 'Annuler la suppression du compte'"
        @close="handleClose"
    >
        
        <div v-if="isDeleted" class="delete-account-success" role="status">

            <p>Votre compte a été supprimé avec succès.</p>

            <p>Redirection vers la page de connexion...</p>
            
        </div>

        <form v-else class="delete-account-form" @submit.prevent="handleSubmit">

            <p class="delete-account-warning">Cette action est définitive. Pour confirmer la suppression, saisissez votre mot de passe.</p>

            <label for="delete-account-password">Entrez votre mot de passe pour confirmer la suppression</label>

            <div class="password-input-wrapper">

                <input
                    id="delete-account-password"
                    v-model="password"
                    :type="showUserPassword ? 'text' : 'password'"
                    autocomplete="current-password"
                    required
                    :disabled="isLoading"
                    @input="clearError"
                >

                <button
                    class="password-visibility-button"
                    type="button"
                    :aria-label="showUserPassword ? 'Masquer le nouveau mot de passe' : 'Afficher le nouveau mot de passe'"
                    :title="showUserPassword ? 'Masquer le nouveau mot de passe' : 'Afficher le nouveau mot de passe'"
                    @click="showUserPassword = !showUserPassword"
                >

                    <svg v-if="showUserPassword" aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
                        <circle cx="12" cy="12" r="3"/>
                    </svg>

                    <svg v-else aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M3 3l18 18M10.6 5.2A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17.8 17.8 0 0 1-3.1 3.9M6.2 6.2C3.5 8.1 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4.1-.9"/>
                        <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>
                    </svg>

                </button>
                
            </div>

            <p v-if="error" class="delete-account-error" role="alert">{{ error }}</p>

            <div class="delete-account-actions">

                <button class="confirm-delete-account" type="submit" :disabled="isLoading || !password">
                    {{ isLoading ? 'Suppression...' : 'Supprimer définitivement' }}
                </button>

                <button class="cancel-delete-account" type="button" :disabled="isLoading" @click="handleClose">
                    Annuler
                </button>

            </div>

        </form>

    </BaseModal>

</template>

<style scoped>

    .delete-account-form {
        display: flex;
        flex-direction: column;
        gap: 12px;
        text-align: left;
    }

    .delete-account-warning {
        margin: 0;
        line-height: 1.5;
    }

    .delete-account-success {
        margin: 15px;
        font-weight: bold;
        color: green;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
    }

    .delete-account-success p {
        margin: 0;
    }

    .delete-account-form input {
        width: 100%;
        padding: 5px;
        border: 1px solid #777;
        border-radius: 6px;
        font: inherit;
    }

    .delete-account-error {
        margin: 0;
        color: #b00020;
    }

    .delete-account-actions {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 12px;
        margin-top: 8px;
    }

    .delete-account-actions button {
        padding: 10px 14px;
        border: 0;
        border-radius: 6px;
        color: white;
        font: inherit;
        font-weight: bold;
        cursor: pointer;
    }

    .confirm-delete-account {
        background: #b4232c;
    }

    .cancel-delete-account {
        background: #555;
    }

    .delete-account-actions button:disabled {
        cursor: no-drop;
        opacity: 0.6;
    }

    .password-input-wrapper {
        position: relative;
    }

    .password-visibility-button {
        position: absolute;
        top: 40%;
        right: 0px;
        transform: translateY(-50%);
        border: none;
        background: transparent;
        color: rgb(2, 35, 83);
        width: 32px;
        height: 32px;
        padding: 5px;
    }

    .password-visibility-button svg {
        display: block;
        width: 100%;
        height: 100%;
        fill: none;
        stroke: currentColor;
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke-width: 1px;
    }

</style>
