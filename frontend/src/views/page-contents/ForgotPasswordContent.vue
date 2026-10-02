<script setup>

    import { useForgotPassword } from "@/composables/useForgotPassword";

    const { email, message, error, loading, handleForgotPassword, clearMessage } = useForgotPassword();

</script>

<template>

    <main>
        
        <section class="section-formulaire">

            <!-- Formulaire d'oublie du mot de passe (demande l'email) -->
            <form @submit.prevent="handleForgotPassword" class="form-forgot-password">

                <div class="form-container">

                    <div class="forgot-container">

                        <!-- Champ pour l'adresse e-mail -->
                        <label class="required" for="email">Entrez votre adresse magique :</label>
                        <div>
                           <input @input="clearMessage" class="input-form" id="email" v-model="email" type="email" autocomplete="email" required/>
                        </div>
                    
                    </div>

                    <button class="button-reset-submit" type="submit" :disabled="loading">
                        {{ loading ? "Envoi en cours..." : "Réinitialiser mon mot de passe" }}
                    </button>

                    <p class="message-text" v-if="message">
                        {{ message }}
                    </p>

                    <p class="error-text" v-if="error">
                        {{ error }}
                    </p>

                </div>

            </form>

        </section>

    </main>

</template>

<style scoped>

    .section-formulaire {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }

    .form-forgot-password {
        height: 70vh;
        width: 50%;
        max-width: 500px;
        margin: 20px 0px;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        background-image: url(/images/FeuilleIncriptionBackground.jpg);
        background-position: center;
        background-repeat: no-repeat;
        background-size: 100% 100%;
        border-radius: 12px;
        border: 2px solid #ccc;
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
        color: rgb(2, 35, 83);
    }

    label {
        font-weight: bold;
        margin-top: 15px;
    }

    .input-form {
        background: bisque;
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
        width: 80%;
        margin-top: 10px;
        padding: 6px;
        border: 2px solid #602b86;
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
        font-size: small;
        background: linear-gradient(45deg, #6c44ea, #db2f2f);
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
