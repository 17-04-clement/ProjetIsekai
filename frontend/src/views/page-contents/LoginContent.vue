<script setup>

    import { ref } from 'vue';
    
    import { useLogin } from '@/composables/useLogin.js';

    const formRef = ref(null);
    const showUserPassword = ref(false);

    const { form, error_message, handleLogin, clearErrorMessage } = useLogin(formRef);

</script>

<template>

    <!-- Contenu principal de la page de connexion -->
    <main>

        <section class="section-formulaire">

            <!-- Formulaire de connexion -->
            <form @submit.prevent="handleLogin" class="formIsekai formConnexionIsekai" ref="formRef">

                <div class="connexion-container">
                    <!-- Champ pour l'adresse e-mail -->
                    <label class="required" for="emailConnexion">Adresse e-mail :</label>
                    <input v-model="form.email" class="inputform" type="email" @input="clearErrorMessage" maxlength="75" id="emailConnexion" name="email" required autocomplete="username">

                    <!-- Champ pour le mot de passe -->
                    <label class="required" for="motdepasseConnexion">Mot de passe :</label>
                    <div class="password-input-wrapper">
                        <input v-model="form.motdepasse" class="inputform" :type="showUserPassword ? 'text' : 'password'" @input="clearErrorMessage" maxlength="100" id="motdepasseConnexion" name="password" required autocomplete="current-password">
                        <button class="password-visibility-button" type="button" :aria-label="showUserPassword ? 'Masquer le nouveau mot de passe' : 'Afficher le nouveau mot de passe'" :title="showUserPassword ? 'Masquer le nouveau mot de passe' : 'Afficher le nouveau mot de passe'" @click="showUserPassword = !showUserPassword">
                            <svg v-if="showUserPassword" aria-hidden="true" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
                            <svg v-else aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.2A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17.8 17.8 0 0 1-3.1 3.9M6.2 6.2C3.5 8.1 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4.1-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>
                        </button>
                    </div>

                </div>

                <div class="btnSoumission">
                    <!-- Bouton pour soumettre le formulaire de connexion -->
                    <button type="submit" class="submitBtn">Se connecter</button>
                </div>

                <!-- Affichage du message d'erreur en cas de problème de connexion -->
                <p v-if="error_message" class="error-message"> {{ error_message }} </p>

            </form>

        </section>

    </main>

</template>

<style scoped>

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
        stroke-width: 2;
    }

    .error-message {
        color: red;
        font-weight: bold;
        margin-top: 20px;
    }

    .section-formulaire {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }

    .formIsekai {
        height: 100vh;
        width: 80%;
        margin: 20px 0px;
        background-image: url('/images/FeuilleIncriptionBackground.jpg');
        background-position: center;
        background-repeat: no-repeat;
        background-size: cover;
        border-radius: 12px;
        border: 2px solid #ccc;
        box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
    }

    .formConnexionIsekai{
        height: 70vh;
        width: 50%;
    }

    .connexion-container{
        display: grid;
        grid-template-columns: 1fr;
        margin: 140px 40px 20px 40px;
        grid-gap: 30px;
    }

    /* On cible le début du texte, que ce soit un label ou une légende */
    label.required::before, fieldset.required legend::before {
        content: "* ";
        color: rgb(2, 35, 83);
    }

    /* On s'assure que le fieldset lui-même n'affiche rien */
    fieldset.required::before {
        content: none;
    }

    label {
        font-weight: bold;
        margin-top: 15px;
    }

    .inputform {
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

    .btnSoumission {
        margin: 10px 30px 5px 30px;
    }

    .submitBtn {
        background: linear-gradient(90deg, #f73434, #7b3af5);
    }

    .submitBtn:hover {
        background: linear-gradient(90deg, #7b3af5, #f73434);
        transform: scale(1.05); /*Fait un peu agrandir le bouton quand on passe la souris dessus */
    }

</style>
