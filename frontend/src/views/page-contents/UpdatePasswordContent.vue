<script setup>

    import { ref } from 'vue';

    import { useUpdateProfile } from '@/composables/useUpdateProfile.js';

    const formRef = ref(null);
    const showCurrentPassword = ref(false);
    const showNewPassword = ref(false);
    const showConfirmPassword = ref(false);

    const { passwordForm, error_message, handleChangePassword } = useUpdateProfile(formRef);

    // Remettre l'erreur à null lorsque l'utilisateur modifie les champs du formulaire
    function resetErrorMessage() {
        error_message.value = null;
    }

</script>

<template>

    <!-- Contenu principal de la page de mise à jour du mot de passe -->
    <main>

        <section>

            <div class="carte-guilde fiche-personnage">

                <h3>Modifier votre mot de passe</h3>

                <p>Modifier votre mot de passe pour vous protéger contre les aventuriers qui pourraient tenter de s'authentifier avec vos identifiants.</p>

                <form @submit.prevent="handleChangePassword" class="formIsekai formUpdateProfileIsekai" ref="formRef">

                    <div class="password-container">

                        <div>
                            <label class="required" for="current-password">Mot de passe actuel :</label>
                            <div class="password-input-wrapper">

                                <input v-model="passwordForm.currentPassword" @input="resetErrorMessage" class="inputform" :type="showCurrentPassword ? 'text' : 'password'" id="current-password" minlength="8" maxlength="72" required autocomplete="current-password">
                                
                                <button class="password-visibility-button" type="button" :aria-label="showCurrentPassword ? 'Masquer le mot de passe actuel' : 'Afficher le mot de passe actuel'" :title="showCurrentPassword ? 'Masquer le mot de passe actuel' : 'Afficher le mot de passe actuel'" @click="showCurrentPassword = !showCurrentPassword">
                                    <svg v-if="showCurrentPassword" aria-hidden="true" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
                                    <svg v-else aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.2A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17.8 17.8 0 0 1-3.1 3.9M6.2 6.2C3.5 8.1 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4.1-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>
                                </button>

                            </div>
                        </div>

                        <div>
                            <label class="required" for="new-password">Nouveau mot de passe :</label>
                            
                            <div class="password-input-wrapper">

                                <input v-model="passwordForm.newPassword" @input="resetErrorMessage" class="inputform" :type="showNewPassword ? 'text' : 'password'" id="new-password" minlength="8" maxlength="72" required autocomplete="new-password">
                                
                                <button class="password-visibility-button" type="button" :aria-label="showNewPassword ? 'Masquer le nouveau mot de passe' : 'Afficher le nouveau mot de passe'" :title="showNewPassword ? 'Masquer le nouveau mot de passe' : 'Afficher le nouveau mot de passe'" @click="showNewPassword = !showNewPassword">
                                    <svg v-if="showNewPassword" aria-hidden="true" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
                                    <svg v-else aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.2A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17.8 17.8 0 0 1-3.1 3.9M6.2 6.2C3.5 8.1 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4.1-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>
                                </button>

                            </div>

                        </div>
                        
                        <div>
                            <label class="required" for="confirm-password">Confirmer le nouveau mot de passe :</label>
                            <div class="password-input-wrapper">
                                
                                <input v-model="passwordForm.confirmPassword" @input="resetErrorMessage" class="inputform" :type="showConfirmPassword ? 'text' : 'password'" id="confirm-password" minlength="8" maxlength="72" required autocomplete="new-password">
                                
                                <button class="password-visibility-button" type="button" :aria-label="showConfirmPassword ? 'Masquer la confirmation du mot de passe' : 'Afficher la confirmation du mot de passe'" :title="showConfirmPassword ? 'Masquer la confirmation du mot de passe' : 'Afficher la confirmation du mot de passe'" @click="showConfirmPassword = !showConfirmPassword">
                                    <svg v-if="showConfirmPassword" aria-hidden="true" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
                                    <svg v-else aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.2A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17.8 17.8 0 0 1-3.1 3.9M6.2 6.2C3.5 8.1 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4.1-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>
                                </button>

                            </div>
                        </div>
                        
                    </div>

                    <button class="btn-updateProfile buttonUpdateProfile" type="submit">Modifier le mot de passe</button>

                </form>

                <div v-if="error_message">
                    <!-- Affichage du message d'erreur en cas de problème de connexion -->
                    <p class="error-message">{{ error_message }}</p>
                </div>

            </div>

        </section>

    </main>

</template>

<style scoped>

    .btn-container-back-dashboard {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
    }

    .error-message {
        font-size: 1rem;
        color: red;
        font-weight: bold;
        margin-top: 10px;
        text-align: center;
    }

    .buttonUpdateProfile{
        grid-column: 1 / 3; /* commence à la colonne 1 et finit avant la colonne 3 */
        margin: 15px 90px 15px 90px;
    }

    .update-container {
        margin: 30px 50px 30px 50px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        grid-gap: 15px;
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

    /* On cible le début du texte, que ce soit un label ou une légende */
    label.required::before, fieldset.required legend::before {
        content: "* ";
        color: rgb(2, 35, 83);
    }

    /* On s'assure que le fieldset lui-même n'affiche rien */
    fieldset.required::before {
        content: none;
    }

    .arme-option label {
        cursor: pointer;
        font-size: 16px;
        display: inline-block;
    }

    label {
        font-weight: bold;
        margin-top: 15px;
    }

    fieldset {
    border: none;
    padding: 0;
    margin: 0;
    }

    legend {
    font-weight: bold;
    margin-bottom: 5px;
    }

    .inputform, select, textarea {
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
        stroke-width: 2;
    }

    .btn-updateProfile{
        background: linear-gradient(90deg, #2de045, #0a72e9);
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 8px;
        cursor: pointer;
        text-decoration: none;
        font-size: 16px;
        font-weight: bold;
        transition: all 0.3s ease;
    }

    .btn-updateProfile:hover {
        background: linear-gradient(90deg, #0a72e9, #2de045);
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
    }

    .fiche-personnage p {
        font-size: 1.3rem; /* Augmenté pour plus de lisibilité */
        line-height: 1.8; /* Espacement légèrement augmenté */
        margin-bottom: 15px; /* Plus d'espace entre les paragraphes */
        animation: apparition 1s ease-in-out;
    }

    /* ======= CARTE DE GUILDE ======= */

    .carte-guilde {
        max-width: 650px; /* Augmenté pour une carte plus large */
        margin: 30px auto; /* Plus de marge verticale */
        background: url('/images/bois-fond.jpg') no-repeat center center;
        background-size: cover; /* couvre toute la carte */
        border: 10px solid #616468; /* Bordure légèrement plus épaisse */
        border-radius: 20px; /* Coins plus arrondis */
        padding: 20px; /* Padding augmenté pour plus d'espace intérieur */
        box-shadow: 0 10px 25px rgba(0,0,0,0.3); /* Ombre plus prononcée */
        font-family: 'Segoe UI', sans-serif;
        color: #fff;
        text-align: center;
        transform: scale(1); /* Préparation pour une animation d'entrée */
        transition: transform 0.5s ease; /* Transition douce */
    }

    .carte-guilde:hover {
        transform: scale(1.02); /* Léger zoom au survol pour un effet interactif */
    }

    .carte-guilde h2 {
        color: #ffecb3; /* couleur crème pour contraster avec le bois */
        margin-bottom: 15px; /* Plus d'espace */
        font-size: 1.8rem; /* Titre plus grand */
    }

    .carte-guilde p {
        margin: 10px 0; /* Plus d'espace vertical */
        font-size: 1.2rem; /* Texte plus grand */
        text-shadow: 1px 1px 2px #000; /* léger ombrage pour la lisibilité */
    }

    .carte-guilde .classe, .carte-guilde .arme {
        font-weight: bold;
        color: #ffd700;
    }

    .carte-guilde .email {
        font-style: italic;
        font-size: 1rem;
        color: #eee;
    }

    .carte-guilde .histoire {
        font-style: italic;
    }

    @keyframes apparition {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
    }

</style>
