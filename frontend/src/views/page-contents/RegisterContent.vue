<script setup>

import { ref } from 'vue';

import { useRegister } from '@/composables/useRegister.js';

import RegisterModal from '@/components/RegisterModal.vue';

const formRef = ref(null);
const showNewPassword = ref(false);
const showConfirmPassword = ref(false);

const { form, showRegisterModal, armesDisponibles, error_message, handleSubmit, handleHistoryInput, handleRegister, clearErrorMessage } = useRegister(formRef);

</script>

<template>

    <!-- Contenu principal de la page d'Register -->
    <main>

        <section class="section-formulaire">

            <!-- Formulaire -->
            <form @submit.prevent="handleSubmit" class="formIsekai" ref="formRef">

                <div class="Register-container">

                    <div class="nom">
                        <!-- Nom -->
                        <label class="required" for="nom">Nom :</label>
                        <input v-model="form.nom" class="inputform" type="text" maxlength="30" placeholder="Nom de votre personnage" id="nom" name="nom" required autocomplete="name">
                    </div>
                    
                    <div class="prenom">
                        <!-- Prénom -->
                        <label class="required" for="prenom">Prénom :</label>
                        <input v-model="form.prenom" class="inputform" type="text" maxlength="30" placeholder="Prénom de votre personnage" id="prenom" name="prenom" required autocomplete="given-name">
                    </div>

                    <div class="email">
                        <!-- Email -->
                        <label class="required" for="email">Adresse magique :</label>
                        <input v-model="form.email" class="inputform" type="email" @input="clearErrorMessage" maxlength="75" placeholder="Adresse email de votre personnage" id="email" name="email" required autocomplete="email">
                    </div>

                    <div class="age">
                        <!-- Âge -->
                        <label class="required" for="age">Âge :</label>
                        <input v-model="form.age" class="inputform" type="number" maxlength="3" placeholder="Âge de votre personnage" id="age" name="age" min="5" max="100" required>
                    </div>

                    <div class="motdepasse">
                        <!-- Mot de passe -->
                        <label class="required" for="motdepasse">Mot de passe :</label>
                        <div class="password-input-wrapper">
                            <input v-model="form.motdepasse" class="inputform" :type="showNewPassword ? 'text' : 'password'" @input="clearErrorMessage" minlength="8" maxlength="72" placeholder="Mot de passe pour votre personnage" id="motdepasse" name="motdepasse" required autocomplete="new-password">
                            <button class="password-visibility-button" type="button" :aria-label="showNewPassword ? 'Masquer le nouveau mot de passe' : 'Afficher le nouveau mot de passe'" :title="showNewPassword ? 'Masquer le nouveau mot de passe' : 'Afficher le nouveau mot de passe'" @click="showNewPassword = !showNewPassword">
                                <svg v-if="showNewPassword" aria-hidden="true" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
                                <svg v-else aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.2A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17.8 17.8 0 0 1-3.1 3.9M6.2 6.2C3.5 8.1 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4.1-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>
                            </button>
                        </div>
                    </div>

                    <div class="confirm-motdepasse">
                        <!-- Confirmation mot de passe -->
                        <label class="required" for="confirm-motdepasse">Confirmer mot de passe :</label>
                        <div class="password-input-wrapper">
                            <input v-model="form.confirmMotdepasse" class="inputform" :type="showConfirmPassword ? 'text' : 'password'" @input="clearErrorMessage" minlength="8" maxlength="72" placeholder="Confirmez votre mot de passe" id="confirm-motdepasse" name="confirm-motdepasse" required autocomplete="new-password">
                            <button class="password-visibility-button" type="button" :aria-label="showConfirmPassword ? 'Masquer la confirmation du mot de passe' : 'Afficher la confirmation du mot de passe'" :title="showConfirmPassword ? 'Masquer la confirmation du mot de passe' : 'Afficher la confirmation du mot de passe'" @click="showConfirmPassword = !showConfirmPassword">
                                <svg v-if="showConfirmPassword" aria-hidden="true" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
                                <svg v-else aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.2A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17.8 17.8 0 0 1-3.1 3.9M6.2 6.2C3.5 8.1 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4.1-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>
                            </button>
                        </div>
                    </div>

                    <div class="classe">
                        <!-- Classe -->
                        <label class="required" for="classe">Classe :</label>
                        <select v-model="form.classe" id="classe" name="classe" required>
                            <option value="guerrier">Guerrier</option>
                            <option value="tank">Tank</option>
                            <option value="archer">Archer</option>
                            <option value="mage">Mage</option>
                            <option value="voleur">Voleur</option>
                            <option value="invocateur">Invocateur</option>
                            <option value="soigneur">Soigneur</option>
                            <option value="nain">Nain</option>
                            <option value="fermier">Fermier</option>
                        </select>
                    </div>

                    <div class="sexe">
                        <!-- Sexe -->
                        <label class="required" for="sexe">Sexe :</label>
                        <select v-model="form.sexe" id="sexe" name="sexe" required>
                            <option value="masculin">Masculin</option>
                            <option value="féminin">Féminin</option>
                            <option value="non-binaire">Non-binaire</option>
                        </select>
                    </div>
                                                
                    <div class="armes">
                        <!-- Armes -->
                        <fieldset class="required" for="armes">
                            <legend id="armes" name="armes">Choisissez votre arme :</legend>

                            <div v-for="arme in armesDisponibles" :key="arme.id" class="arme-option">
                                <input v-model="form.arme" type="radio" name="armes" :id="arme.id" :value="arme.id" required/>
                                <label :for="arme.id"> {{ arme.icon }} {{ arme.label }} </label>
                            </div>

                        </fieldset>
                    </div>

                    <div class="histoire">
                        <!-- Histoire -->
                        <label for="histoire">Décrivez votre histoire tragique :</label>
                        <textarea v-model="form.histoire" @input="handleHistoryInput" id="histoire" name="histoire" rows="4" placeholder="Ex : renversé par un camion..." maxlength="500"></textarea>
                        <p class="hint">Les mots de plus de 30 caractères sont automatiquement tronqués.</p>
                    </div>

                </div>

                <!-- Soumission -->
                <div class="btnSoumission">
                    <p>Si vous êtes prêt alors appuyez sur ce bouton :</p>
                    <button class="submitBtn" type="submit">✨ S’inscrire dans l’Isekai ✨</button>
                </div>

            </form>

        </section>

    </main>

    <RegisterModal
        :visible="showRegisterModal"
        :formData="form"
        :errorMessage="error_message"
        :onConfirm="handleRegister"
        @close="showRegisterModal = false"
    />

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
        background-image: url('/images/FeuilleIncriptionBackground.jpg');
        background-position: center;
        background-repeat: no-repeat;
        background-size: cover;
        border-radius: 12px;
        border: 2px solid #ccc;
        box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
    }

    .Register-container {
        display: grid;
        grid-template-columns: 1fr 1fr;
        margin: 170px 50px 0px 50px;
        grid-gap: 15px;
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

    .hint {
        margin-top: 4px;
        font-size: 0.85rem;
        color: #333;
        opacity: 0.8;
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

    .btnSoumission {
        margin: 10px 30px 5px 30px;
    }

    .submitBtn {
        margin-top: 15px;
        background: linear-gradient(90deg, #f73434, #7b3af5);
    }

    .submitBtn:hover {
        background: linear-gradient(90deg, #7b3af5, #f73434);
        transform: scale(1.05); /*Fait un peu agrandir le bouton quand on passe la souris dessus */
    }

</style>
