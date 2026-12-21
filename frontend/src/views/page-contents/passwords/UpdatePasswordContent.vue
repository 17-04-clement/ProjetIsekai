<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref } from 'vue';

    // Importation du/des composable(s) pour le composant.
    import { useUserUpdateProfile } from '@/composables/profile/useUserUpdateProfile.js';

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        passwordForm,
        error_message,
        passwordSuccessMessage,
        isChangingPassword,
        handleChangePassword
    } = useUserUpdateProfile();
    
    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const showCurrentPassword = ref(false);
    const showNewPassword = ref(false);
    const showConfirmPassword = ref(false);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function resetErrorMessage() {
        error_message.value = '';
        passwordSuccessMessage.value = '';
    };

</script>

<template>

    <!-- Contenu principal de la page de mise à jour du mot de passe -->
    <main>

        <section>

            <div class="carte-guilde fiche-personnage">

                <h3>Modifier votre mot de passe</h3>

                <p>Modifier votre mot de passe pour vous protéger contre les aventuriers qui pourraient tenter de s'authentifier avec vos identifiants.</p>

                <form @submit.prevent="handleChangePassword">

                    <div class="password-container">

                        <div>

                            <label class="required" for="current-password">Mot de passe actuel :</label>

                            <div class="password-input-wrapper">

                                <input
                                    v-model="passwordForm.currentPassword"
                                    @input="resetErrorMessage"
                                    class="input-form"
                                    :type="showCurrentPassword ? 'text' : 'password'"
                                    id="current-password"
                                    minlength="8"
                                    maxlength="72"
                                    required 
                                    autocomplete="current-password"
                                >
                                
                                <button
                                    class="password-visibility-button"
                                    type="button"
                                    :aria-label="showCurrentPassword ? 'Masquer le mot de passe actuel' : 'Afficher le mot de passe actuel'"
                                    :title="showCurrentPassword ? 'Masquer le mot de passe actuel' : 'Afficher le mot de passe actuel'"
                                    @click="showCurrentPassword = !showCurrentPassword"
                                >

                                    <svg v-if="showCurrentPassword" aria-hidden="true" viewBox="0 0 24 24">
                                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
                                        <circle cx="12" cy="12" r="3"/>
                                    </svg>

                                    <svg v-else aria-hidden="true" viewBox="0 0 24 24">
                                        <path d="M3 3l18 18M10.6 5.2A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17.8 17.8 0 0 1-3.1 3.9M6.2 6.2C3.5 8.1 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4.1-.9"/>
                                        <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>
                                    </svg>

                                </button>

                            </div>

                        </div>

                        <div>

                            <label class="required" for="new-password">Nouveau mot de passe :</label>

                            <div class="password-input-wrapper">

                                <input
                                    v-model="passwordForm.newPassword"
                                    @input="resetErrorMessage"
                                    class="input-form"
                                    :type="showNewPassword ? 'text' : 'password'"
                                    id="new-password"
                                    minlength="8"
                                    maxlength="72"
                                    required
                                    autocomplete="new-password"
                                >

                                <button
                                    class="password-visibility-button"
                                    type="button"
                                    :aria-label="showNewPassword ? 'Masquer le nouveau mot de passe' : 'Afficher le nouveau mot de passe'"
                                    :title="showNewPassword ? 'Masquer le nouveau mot de passe' : 'Afficher le nouveau mot de passe'"
                                    @click="showNewPassword = !showNewPassword"
                                >

                                    <svg v-if="showNewPassword" aria-hidden="true" viewBox="0 0 24 24">
                                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
                                        <circle cx="12" cy="12" r="3"/>
                                    </svg>

                                    <svg v-else aria-hidden="true" viewBox="0 0 24 24">
                                        <path d="M3 3l18 18M10.6 5.2A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17.8 17.8 0 0 1-3.1 3.9M6.2 6.2C3.5 8.1 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4.1-.9"/>
                                        <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>
                                    </svg>

                                </button>

                            </div>

                        </div>
                        
                        <div>

                            <label class="required" for="confirm-password">Confirmer le nouveau mot de passe :</label>

                            <div class="password-input-wrapper">
                                
                                <input
                                    v-model="passwordForm.confirmPassword"
                                    @input="resetErrorMessage"
                                    class="input-form"
                                    :type="showConfirmPassword ? 'text' : 'password'"
                                    id="confirm-password"
                                    minlength="8"
                                    maxlength="72"
                                    required
                                    autocomplete="new-password"
                                >

                                <button class="password-visibility-button" type="button" :aria-label="showConfirmPassword ? 'Masquer la confirmation du mot de passe' : 'Afficher la confirmation du mot de passe'" :title="showConfirmPassword ? 'Masquer la confirmation du mot de passe' : 'Afficher la confirmation du mot de passe'" @click="showConfirmPassword = !showConfirmPassword">

                                    <svg v-if="showConfirmPassword" aria-hidden="true" viewBox="0 0 24 24">
                                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
                                        <circle cx="12" cy="12" r="3"/>
                                    </svg>

                                    <svg v-else aria-hidden="true" viewBox="0 0 24 24">
                                        <path d="M3 3l18 18M10.6 5.2A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17.8 17.8 0 0 1-3.1 3.9M6.2 6.2C3.5 8.1 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4.1-.9"/>
                                        <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>
                                    </svg>

                                </button>

                            </div>

                        </div>
                        
                    </div>

                    <button class="btn-update-profile" type="submit" :disabled="isChangingPassword">
                        {{ isChangingPassword ? 'Modification en cours…' : 'Modifier le mot de passe' }}
                    </button>

                </form>

                <p v-if="passwordSuccessMessage" class="success-message" role="status" aria-live="polite">{{ passwordSuccessMessage }}</p>

                <div v-if="error_message">

                    <p class="error-message">{{ error_message }}</p>

                </div>

            </div>

        </section>

    </main>

</template>

<style scoped>

    .fiche-personnage p {
        font-size: 1rem;
        margin-bottom: 15px;
        animation: apparition 1s ease-in-out; /* Animation de la carte*/
    }

    .error-message {
        font-size: 1rem;
        color: red;
        font-weight: bold;
        margin-top: 10px;
        text-align: center;
    }

    .success-message {
        margin: 10px 20px;
        padding: 10px 14px;
        border: 1px solid #8ef0a1;
        border-radius: 8px;
        background: rgb(10 88 32 / 85%);
        color: #fff;
        font-weight: 700;
        text-align: center;
    }

    .btn-update-profile:disabled {
        cursor: wait;
        opacity: 0.7;
    }

    .password-container {
        margin: 30px 50px;
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    .password-container > div:first-of-type {
        grid-column: 1 / -1;
    }

    label.required::before {
        content: "* ";
        color: rgb(2, 35, 83);
    }

    label {
        margin-top: 15px;
        font-style: italic;
        font-weight: bold;
        color: #e7b307;
    }

    .input-form, select, textarea {
        background: bisque;
        width: 100%;
        padding: 8px;
        margin-top: 8px;
        margin-bottom: 8px;
        border: 1px solid #aaa;
        text-align: center;
        border-radius: 20px;
        overflow-wrap: break-word;
        word-break: break-all;
        white-space: pre-wrap;
    }

    .password-input-wrapper {
        position: relative;
    }

    .password-visibility-button {
        position: absolute;
        top: 40%;
        right: 8px;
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

    @keyframes apparition {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 640px) {

        .fiche-personnage p {
            font-size: small;
        }

        label {
            font-size: small;
        }

        .input-form {
            font-size: small;
            margin-top: 0px;
            margin-bottom: 0px;
            padding: 5px;
        }
        
        .password-container {
            margin: 15px;
        }
        
        .btn-update-profile {
            font-size: x-small;
        }

    }

</style>
