<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref } from 'vue';

    // Importation du/des composable(s) pour le composant.
    import { useRegister } from '@/composables/auth/useRegister.js';

    // Importation du/des composant(s) utilisé(s) dans le composant.
    import RegisterModal from '@/components/auth/RegisterModal.vue';

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const { form, showRegisterModal, armesDisponibles, error_message, handleSubmit, handleHistoryInput, handleRegister, clearErrorMessage } = useRegister();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const showNewPassword = ref(false);
    const showConfirmPassword = ref(false);

</script>

<template>

    <!-- Contenu principal de la page d'inscription -->
    <main class="register-page">

        <section class="section-formulaire">

            <div class="intro-form-text">

                <p class="intro-text">
                    Ce formulaire représente votre première étape pour rejoindre l'Isekai.
                    Prenez le temps de remplir soigneusement les informations demandées afin de mettre toutes les chances de votre côté
                    et de pouvoir prendre part à cette aventure hors du commun !
                </p>

                <p class="intro-text">
                    <strong>⚠️ Important : Veillez à conserver votre mot de passe en lieu sûr.
                        Celui-ci vous permettra d'accéder à votre compte et de le modifier si nécessaire.
                        Ne le partagez avec personne !
                    </strong>
                </p>

                <p class="intro-text">Que votre aventure commence ! ✨</p>

            </div>

            <!-- Formulaire d'inscription -->
            <form @submit.prevent="handleSubmit" class="form-isekai">

                <div class="formulaire-container">

                    <div class="register-container">

                        <div class="nom">

                            <label class="required" for="nom">Nom :</label>

                            <input
                                v-model="form.nom"
                                class="input-form"
                                type="text"
                                maxlength="30"
                                placeholder="Nom de votre personnage"
                                id="nom"
                                name="nom"
                                required
                                autocomplete="name"
                            >

                        </div>

                        <div class="prenom">

                            <label class="required" for="prenom">Prénom :</label>

                            <input
                                v-model="form.prenom"
                                class="input-form"
                                type="text"
                                maxlength="30"
                                placeholder="Prénom de votre personnage"
                                id="prenom"
                                name="prenom"
                                required
                                autocomplete="given-name"
                            >

                        </div>

                        <div class="email">

                            <label class="required" for="email">Adresse magique :</label>

                            <input
                                v-model="form.email"
                                class="input-form"
                                type="email"
                                @input="clearErrorMessage"
                                maxlength="75"
                                placeholder="Adresse email de votre personnage"
                                id="email"
                                name="email"
                                required
                                autocomplete="email"
                            >

                        </div>

                        <div class="age">

                            <label class="required" for="age">Âge :</label>

                            <input
                                v-model="form.age"
                                class="input-form"
                                type="number"
                                maxlength="3"
                                placeholder="Âge de votre personnage"
                                id="age"
                                name="age"
                                min="5"
                                max="100"
                                required
                            >

                        </div>

                        <div class="motdepasse">

                            <label class="required" for="motdepasse">Mot de passe :</label>

                            <div class="password-input-wrapper">

                                <input
                                    v-model="form.motdepasse"
                                    class="input-form"
                                    :type="showNewPassword ? 'text' : 'password'"
                                    @input="clearErrorMessage"
                                    maxlength="72" placeholder="Mot de passe pour votre personnage"
                                    id="motdepasse"
                                    name="motdepasse"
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

                        <div class="confirm-motdepasse">

                            <label class="required" for="confirm-motdepasse">Confirmation :</label>

                            <div class="password-input-wrapper">

                                <input
                                    v-model="form.confirmMotdepasse"
                                    class="input-form"
                                    :type="showConfirmPassword ? 'text' : 'password'"
                                    @input="clearErrorMessage"
                                    maxlength="72"
                                    placeholder="Confirmez votre mot de passe"
                                    id="confirm-motdepasse"
                                    name="confirm-motdepasse"
                                    required
                                    autocomplete="new-password"
                                >

                                <button
                                    class="password-visibility-button"
                                    type="button"
                                    :aria-label="showConfirmPassword ? 'Masquer la confirmation du mot de passe' : 'Afficher la confirmation du mot de passe'"
                                    :title="showConfirmPassword ? 'Masquer la confirmation du mot de passe' : 'Afficher la confirmation du mot de passe'"
                                    @click="showConfirmPassword = !showConfirmPassword"
                                >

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

                        <div class="classe">

                            <label class="required" for="classe">Classe :</label>

                            <select
                                v-model="form.classe"
                                id="classe"
                                name="classe"
                                required
                            >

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

                        <div class="genre">

                            <label class="required" for="genre">Genre :</label>

                            <select
                                v-model="form.genre"
                                id="genre"
                                name="genre" 
                                required
                            >

                                <option value="masculin">Masculin</option>

                                <option value="feminin">Féminin</option>

                                <option value="nonbinaire">Non-binaire</option>

                            </select>

                        </div>
                                                    
                        <div class="armes">

                            <fieldset class="required" for="armes">

                                <legend id="armes" name="armes">Arme de départ :</legend>

                                <div class="choice-weapon">

                                    <div
                                        v-for="arme in armesDisponibles"
                                        :key="arme.id"
                                        class="arme-option"
                                    >

                                        <input
                                            v-model="form.arme"
                                            type="radio" name="armes"
                                            :id="arme.id"
                                            :value="arme.id"
                                            required
                                        />

                                        <label :for="arme.id"> {{ arme.icon }} {{ arme.label }} </label>

                                    </div>
                            
                                </div>

                            </fieldset>

                        </div>

                        <div class="histoire">

                            <label for="histoire">Votre histoire tragique :</label>
                            
                            <textarea
                                v-model="form.histoire"
                                @input="handleHistoryInput"
                                id="histoire"
                                name="histoire"
                                rows="4"
                                placeholder="Ex : renversé par un camion..."
                                maxlength="500"
                            >
                            </textarea>
                            
                            <p class="hint">Les mots de plus de 30 caractères sont automatiquement tronqués.</p>
                        
                        </div>

                    </div>

                    <!-- Soumission -->
                    <div class="button-soumission">

                        <p class="submit-text">Si vous êtes prêt alors appuyez sur ce bouton pour découvrir l'isekai :</p>
                        
                        <button class="submitBtn" type="submit">✨ S’inscrire dans l’Isekai ✨</button>

                    </div>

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

    .intro-text {
        margin: 5px;
        padding: 5px;
    }

    .intro-form-text {
        width: 100%;
        max-width: 650px;
        margin-left: auto;
        margin-right: auto;
        display: flex;
        flex-direction: column;
        justify-content: center;
        text-align: center;
        align-items: center;
        background: rgba(20, 24, 38, 0.85);
        border: 1px solid rgba(138, 115, 255, 0.3);
        border-radius: 12px;
        padding: 0.8rem;
        color: #e2e8f0;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(8px);
    }

    .formulaire-container {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 5px;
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
        margin-top: 10px;
    }

    .section-formulaire {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        animation: slideInFromTop 2s ease-out forwards;
    }

    .form-isekai {
        height: 100vh;
        width: 100%;
        max-width: 650px;
        margin-top: 10px;
        margin-left: auto;
        margin-right: auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        background-image: url(/images/FeuilleIncriptionBackground2.jpg);
        background-position: center;
        background-repeat: no-repeat;
        background-size: 100% 100%;
        border-radius: 12px;
        border: 2px solid #0d0d0d;
        box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
        overflow: overlay;
    }

    .register-container {
        width: 80%;
        display: grid;
        grid-template-columns: 1fr 1fr;
        margin: 30px 0px 0px;
        grid-gap: 10px;
        justify-items: stretch;
        align-items: stretch;
        grid-auto-flow: row;
    }

    label.required::before, fieldset.required legend::before {
        content: "* ";
        color: rgb(243, 4, 4);
    }

    fieldset.required::before {
        content: none;
    }

    .arme-option label {
        font-weight: normal;
        cursor: pointer;
        font-size: 14px;
        display: inline-block;
    }

    .choice-weapon {
        display: flex;
        flex-direction: column;
        color: #f0f7ff;
        background: #0d0d0d;
        border: 1px solid #aaa;
        border-radius: 20px;
    }

    .hint {
        margin-top: 4px;
        font-size: 0.85rem;
        color: #ffffff;
        opacity: 0.8;
    }

    label {
        color: aliceblue;
        font-weight: bold;
        margin: 5px;
    }

    fieldset {
        border: none;
        padding: 0;
        margin: 0;
    }

    legend {
        color: aliceblue;
        font-weight: bold;
        margin-bottom: 5px;
    }

    .input-form, select, textarea {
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

    textarea {
        resize: none;
    }

    .button-soumission {
        margin: 10px;
        margin-bottom: 5%;
        width: 80%;
    }

    .submit-text {
        color:aliceblue;
        font-size: medium;
    }

    .submitBtn {
        margin-top: 15px;
    }

    .register-page {
        display: flex;
        flex-direction: row;
        max-height: 700px;
        overflow-y: overlay;
        align-content: flex-start;
        flex-wrap: wrap;
    }

    .register-page::-webkit-scrollbar {
        width: 8px;
    }

    .register-page::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.1);
        border-radius: 10px;
    }

    .register-page::-webkit-scrollbar-thumb {
        background: #888;
        border-radius: 10px;
    }

    .register-page::-webkit-scrollbar-thumb:hover {
        background: #555;
    }

    .register-page {
        scrollbar-width: thin;
        scrollbar-color: rgb(146, 145, 145) rgba(0, 0, 0, 0.1);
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

        .intro-text {
            font-size: small;
            padding: 0px;
        }
        
        .form-isekai {
            height: 75vh;
        }

        .register-container {
            margin: 100px 0px;
            grid-template-columns: 1fr;
        }

        label, legend {
            margin-top: 10px;
            font-size: small;
        }

        .input-form, select {
            margin-top: 0px;
            margin-bottom: 0px;
            padding: 5px;
        }

        .arme-option label {
            font-weight: normal;
            cursor: pointer;
            font-size: 12px;
            display: inline-block;
        }

        .submit-text {
            font-size: small;
        }

        .submitBtn {
            font-size: xx-small;
            padding: 10px;
        }

        .button-soumission {
            margin: 10px 30px 115px 30px;
        }
        
    }

</style>
