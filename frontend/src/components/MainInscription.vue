<script setup>

import ModalInscription from '@/components/ModalInscription.vue';
import { useInscription } from '@/composables/useInscription.js';
import { ref } from 'vue';

const formRef = ref(null);
const { form, showModalInscription, armesDisponibles, error_message, handleSubmit, handleHistoryInput, handleRegister, clearErrorMessage } = useInscription(formRef);

</script>

<template>

    <!-- Contenu principal de la page d'inscription -->
    <main>

        <section class="section-formulaire">

            <!-- Formulaire -->
            <form @submit.prevent="handleSubmit" class="formIsekai" ref="formRef">

                <div class="inscription-container">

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

                    <div class="motdepasse">
                        <!-- Mot de passe -->
                        <label class="required" for="motdepasse">Mot de passe :</label>
                        <input v-model="form.motdepasse" class="inputform" type="password" @input="clearErrorMessage" minlength="8" maxlength="72" placeholder="Mot de passe pour votre personnage" id="motdepasse" name="motdepasse" required autocomplete="new-password">
                    </div>

                    <div class="confirm-motdepasse">
                        <!-- Confirmation mot de passe -->
                        <label class="required" for="confirm-motdepasse">Confirmer mot de passe :</label>
                        <input v-model="form.confirmMotdepasse" class="inputform" type="password" @input="clearErrorMessage" minlength="8" maxlength="72" placeholder="Confirmez votre mot de passe" id="confirm-motdepasse" name="confirm-motdepasse" required autocomplete="new-password">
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

                    <div class="age">
                        <!-- Âge -->
                        <label class="required" for="age">Âge :</label>
                        <input v-model="form.age" class="inputform" type="number" maxlength="3" placeholder="Âge de votre personnage" id="age" name="age" min="5" max="100" required>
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
                    <div v-if="error_message" class="error-message">{{ error_message }} </div>
                    <button class="submitBtn" type="submit">✨ S’inscrire dans l’Isekai ✨</button>
                </div>

            </form>

        </section>

    </main>

    <ModalInscription :visible="showModalInscription" :formData="form" :onConfirm="handleRegister" @close="showModalInscription = false"/>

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
    background-image: url('/images/FeuilleIncriptionBackground.jpg');
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    border-radius: 12px;
    border: 2px solid #ccc;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
}

.inscription-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    margin: 160px 50px 0px 50px;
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
    background: linear-gradient(90deg, #f73434, #7b3af5);
}

.submitBtn:hover {
    background: linear-gradient(90deg, #7b3af5, #f73434);
    transform: scale(1.05); /*Fait un peu agrandir le bouton quand on passe la souris dessus */
}

</style>