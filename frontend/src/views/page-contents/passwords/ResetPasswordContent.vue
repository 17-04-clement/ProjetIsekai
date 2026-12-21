<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref } from "vue";

    // Importation du/des composable(s) pour le composant.
    import { useUserResetPassword } from "@/composables/passwords/useUserResetPassword.js";
    
    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        form,
        message,
        error,
        loading,
        handleResetPassword,
        clearErrorMessage
    } = useUserResetPassword();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const showUserPassword = ref(false);
    const showUserPasswordConfirmation = ref(false);

</script>

<template>

    <!-- Contenu principal de la page de réinitialisation du mot de passe -->
    <main>

        <section class="section-formulaire">

            <form @submit.prevent="handleResetPassword" class="form-reset-password">

                <div class="form-container">

                    <div class="reset-container">
                        
                        <label class="required" for="password">Nouveau mot de passe</label>

                        <div class="password-input-wrapper">

                            <input
                                @input="clearErrorMessage"
                                class="input-form"
                                id="password"
                                v-model="form.password"
                                :type="showUserPassword ? 'text' : 'password'"
                                autocomplete="new-password"
                                required
                            />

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
                        
                        <label class="required" for="passwordConfirmation">Confirmer le nouveau mot de passe</label>

                        <div class="password-input-wrapper">

                            <input
                                @input="clearErrorMessage"
                                class="input-form"
                                id="passwordConfirmation"
                                v-model="form.passwordConfirmation"
                                :type="showUserPasswordConfirmation ? 'text' : 'password'"
                                autocomplete="new-password"
                                required
                            />

                            <button
                                class="password-visibility-button"
                                type="button"
                                :aria-label="showUserPasswordConfirmation ? 'Masquer le nouveau mot de passe' : 'Afficher le nouveau mot de passe'"
                                :title="showUserPasswordConfirmation ? 'Masquer le nouveau mot de passe' : 'Afficher le nouveau mot de passe'"
                                @click="showUserPasswordConfirmation = !showUserPasswordConfirmation"
                            >
                                
                                <svg v-if="showUserPasswordConfirmation" aria-hidden="true" viewBox="0 0 24 24">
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

                    <button class="button-reset-submit" type="submit" :disabled="loading">
                        {{ loading ? "Réinitialisation..." : "Réinitialiser mon mot de passe" }}
                    </button>

                    <p class="message-text" v-if="message">{{ message }}</p>

                    <p class="error-text" v-if="error">{{ error }}</p>

                </div>

            </form>

        </section>

    </main>

</template>

<style scoped>

    .section-formulaire {
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 10px;
    }

    .form-reset-password {
        height: 70vh;
        width: 100%;
        max-width: 500px;
        margin: 20px 0px;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        background-image: url(/images/FeuilleIncriptionBackground2.jpg);
        background-position: center;
        background-repeat: no-repeat;
        background-size: 100% 100%;
        border-radius: 12px;
        border: 2px solid #0d0d0d;
        box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
    }

    .form-container {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
    }

    .reset-container {
        width: 80%;
        display: grid;
        grid-template-columns: 1fr;
        justify-items: stretch;
        grid-gap: 15px;
    }


    .password-input-wrapper {
        display: flex;
        flex-direction: column;
        position: relative;
    }

    .password-visibility-button {
        position: absolute;
        top: 40%;
        right: 0px;
        transform: translateY(-50%);
        border: none;
        background: transparent;
        color: aliceblue;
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

    label.required::before {
        content: "* ";
        color: rgb(243, 4, 4);
    }

    label {
        color: aliceblue;
        font-weight: bold;
        margin-top: 15px;
    }

    .input-form {
        color: #f0f7ff;
        background: #0d0d0d;
        width: 100%;
        padding: 8px;
        margin-top: 8px;
        margin-bottom: 10px;
        border: 1px solid #aaa;
        text-align: center;
        border-radius: 20px;
        overflow-wrap: break-word;
        word-break: break-all;
        white-space: pre-wrap;
    }

    .message-text {
        color: aliceblue;
        width: 80%;
        margin-top: 10px;
        padding: 6px;
        border: 2px solid #ffffff;
        border-radius: 10px;
        font-size: medium;
        font-style: italic;
    }

    .error-text {
        width: 80%;
        margin-top: 10px;
        padding: 5px;
        border: 2px solid #e44023;
        border-radius: 10px;
        font-size: medium;
        font-style: italic;
        color: red;
    }

    .button-reset-submit {
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 8px;
        background: rgb(0 0 0 / 45%);
        color: white;
        text-decoration: none;
    }

    .button-reset-submit:hover {
        background: rgb(255 255 255 / 18%);
        transform: scale(1.05);
    }

    @media (max-width: 640px) {

        .form-reset-password {
            height: 60vh;
            width: 100%;
        }

        .input-form {
            font-size: small;
            padding: 4px;
        }

        .button-reset-submit {
            font-size: x-small;
        }

        label {
            font-size: small;
        }

        .message-text {
            font-size: x-small;
        }

        .error-text {
            font-size: x-small;
        }

    }

</style>
