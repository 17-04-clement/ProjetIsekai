<script setup>

import { useConnexion } from '@/composables/useConnexion.js';
import { ref } from 'vue';

const formRef = ref(null);
const { form, error_message, handleLogin, clearErrorMessage } = useConnexion(formRef);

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
                    <input v-model="form.email" class="inputform" type="email" @input="clearErrorMessage" maxlength="75" id="emailConnexion" name="email" required autocomplete="current-email">

                    <!-- Champ pour le mot de passe -->
                    <label class="required" for="motdepasseConnexion">Mot de passe :</label>
                    <input v-model="form.motdepasse" class="inputform" type="password" @input="clearErrorMessage" maxlength="100" id="motdepasseConnexion" name="password" required autocomplete="current-password">
                    <!-- Affichage du message d'erreur en cas de problème de connexion -->
                    <p v-if="error_message" class="error-message"> {{ error_message }} </p>

                </div>

                <div class="btnSoumission">
                    <!-- Bouton pour soumettre le formulaire de connexion -->
                    <button type="submit" class="submitBtn">Se connecter</button>
                </div>

            </form>

        </section>

    </main>

</template>

<style scoped>

.error-message {
    color: red;
    font-weight: bold;
    margin-top: 10px;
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
    background-image: url(../images/FeuilleIncriptionBackground.jpg);
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    border-radius: 12px;
    border: 2px solid #ccc;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
}

.formConnexionIsekai{
    height: 80vh;
    width: 60%;
}

.connexion-container{
    display: grid;
    grid-template-columns: 1fr;
    margin: 160px 50px 30px 50px;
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