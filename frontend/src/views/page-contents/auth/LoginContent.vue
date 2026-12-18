<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref } from 'vue';
    
    // Importation du/des composable(s) pour le composant.
    import { useLogin } from '@/composables/auth/useLogin.js';

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const { form, error_message, handleLogin, clearErrorMessage } = useLogin();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const showUserPassword = ref(false);

</script>

<template>

    <!-- Contenu principal de la page de connexion -->
    <main>

        <section class="section-formulaire">

            <!-- Formulaire de connexion -->
            <form @submit.prevent="handleLogin" class="form-login-isekai">

                <div class="form-container">

                    <div class="login-container">

                        <label class="required" for="emailConnexion">Adresse magique :</label>
                        
                        <div>

                            <input
                                v-model="form.email"
                                class="input-form"
                                type="email"
                                @input="clearErrorMessage"
                                maxlength="75"
                                id="emailConnexion"
                                name="email"
                                required
                                autocomplete="username"
                            >
                        
                        </div>
                        
                        <label class="required" for="motdepasseConnexion">Mot de passe :</label>

                        <div class="password-input-wrapper">

                            <input
                                v-model="form.motdepasse"
                                class="input-form"
                                :type="showUserPassword ? 'text' : 'password'"
                                @input="clearErrorMessage"
                                maxlength="100"
                                id="motdepasseConnexion"
                                name="password"
                                required
                                autocomplete="current-password"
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

                        <router-link class="forgot-password-link" to="/forgot-password">Mot de passe oublié ?</router-link>

                    </div>

                    <div class="button-soumission">

                        <button type="submit" class="submitBtn">Se connecter</button>

                    </div>

                    <p v-if="error_message" class="error-message"> {{ error_message }} </p>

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
    }

    .form-login-isekai {
        height: 70vh;
        width: 100%;
        max-width: 500px;
        margin: 20px 0px;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        background-image: url('/images/FeuilleIncriptionBackground2.jpg');
        background-position: center;
        background-repeat: no-repeat;
        background-size: 100% 100%;
        border-radius: 12px;
        border: 2px solid #0d0d0d;
        box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
        overflow: overlay;
        animation: slideInFromTop 1.5s ease-out forwards;
    }

    .form-container {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 10px;
    }

    .login-container {
        width: 80%;
        display: grid;
        grid-template-columns: 1fr;
        justify-items: stretch;
        grid-gap: 15px;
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

    .error-message {
        color: red;
        font-weight: bold;
        margin-top: 20px;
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
        margin-bottom: 8px;
        border: 1px solid #aaa;
        text-align: center;
        border-radius: 20px;
        overflow-wrap: break-word;
        word-break: break-all;
        white-space: pre-wrap;
    }

    .button-soumission {
        margin: 10px 30px 5px 30px;
    }

    .forgot-password-link {
        font-size: small;
        color: aliceblue;
    }

    /* 1. Définition de l'animation */
    @keyframes slideInFromTop {

        0% {
            transform: translateY(-100%); /* Commence hors de l'écran (en haut) */
            opacity: 0;                   /* Invisible au début */
        }
        100% {
            transform: translateY(0);    /* Arrive à sa position initiale */
            opacity: 1;                  /* Devient totalement visible */
        }

    }

    @media (max-width: 640px) {

        .form-login-isekai {
            height: 60vh;
            width: 100%;
        }

        .login-container {
            grid-gap: 10px;
        }

        label {
            font-weight: bold;
            margin-top: 5px;
            font-size: small;
        }

        .input-form {
            margin-top: 0px;
            margin-bottom: 0px;
            padding: 5px;
        }

        .submitBtn {
            font-size: x-small;
        }

        .forgot-password-link {
            font-size: x-small;
        }

    }

</style>
