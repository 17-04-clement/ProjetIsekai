<script setup>

    // Importation du/des composable(s) pour le composant.
    import { useUserForgotPassword } from "@/composables/passwords/useUserForgotPassword.js";

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        email,
        message,
        error,
        loading,
        handleForgotPassword,
        clearMessage
    } = useUserForgotPassword();

</script>

<template>

    <!-- Contenu principal de la page d'oubli du mot de passe -->
    <main>
        
        <section class="section-formulaire">

            <!-- Formulaire d'oublie du mot de passe (demande l'email) -->
            <form @submit.prevent="handleForgotPassword" class="form-forgot-password">

                <div class="form-container">

                    <div class="forgot-container">

                        <label class="required" for="email">Entrez votre adresse magique :</label>

                        <div>

                            <input
                                @input="clearMessage"
                                class="input-form"
                                id="email"
                                v-model="email"
                                type="email"
                                autocomplete="email"
                                required
                            />
                        
                        </div>
                    
                    </div>

                    <button class="button-reset-submit" type="submit" :disabled="loading">
                        {{ loading ? "Envoi en cours..." : "Réinitialiser mon mot de passe" }}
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
    }

    .form-forgot-password {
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

    .forgot-container {
        width: 80%;
        display: grid;
        grid-template-columns: 1fr;
        justify-items: stretch;
        grid-gap: 15px;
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

        .form-forgot-password {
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
