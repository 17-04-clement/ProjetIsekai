<script setup>

import ModalInscription from '@/components/ModalInscription.vue';

import { classesArmes } from '@/utils/helpers.js';

import { ref, computed } from 'vue'

const nom = ref('');
const prenom = ref('');
const email = ref('');
const motdepasse = ref('');
const confirmMotdepasse = ref('');
const sexe = ref('masculin');
const age = ref('');
const histoire = ref('');
const armeChoisie = ref('');
const classeChoisie = ref('guerrier');

const armesDisponibles = computed(() => {
    return classesArmes[classeChoisie.value] || []
})

const formRef = ref(null);
const showModalInscription = ref(false);

function saveLocalStorage() {
    // On crée l'objet avec les valeurs ACTUELLES des refs
    const dataToSave = {
        nom: nom.value,
        prenom: prenom.value,
        adresse_magique: email.value,
        sexe: sexe.value,
        age: age.value,
        arme: armeChoisie.value,
        classe: classeChoisie.value,
        histoire: histoire.value,
    };
  
    localStorage.setItem("myForm", JSON.stringify(dataToSave));
}

const handleSubmit = () => {
    if (!formRef.value.checkValidity()) {
        formRef.value.reportValidity();
        return;
    }

    if (motdepasse.value !== confirmMotdepasse.value) {
        alert("Les mots de passe ne correspondent pas");
        return;
    }

    saveLocalStorage();
    showModalInscription.value = true; 
};

</script>

<template>

<!-- Contenu principal de la page d'inscription -->
<main>

    <section class="section-formulaire">

        <!-- Formulaire -->
        <form @submit.prevent="handleSubmit" ref="formRef" class="formIsekai formInscriptionIsekai">

            <div class="inscription-container">

                <div class="nom">
                    <!-- Nom -->
                    <label class="required" for="nom">Nom :</label>
                    <input v-model="nom" class="inputform" type="text" placeholder="Nom de votre personnage" id="nom" name="nom" required autocomplete="name">
                </div>
                
                <div class="prenom">
                    <!-- Prénom -->
                    <label class="required" for="prenom">Prénom :</label>
                    <input v-model="prenom" class="inputform" type="text" placeholder="Prénom de votre personnage" id="prenom" name="prenom" required autocomplete="given-name">
                </div>

                <div class="email">
                    <!-- Email -->
                    <label class="required" for="email">Adresse magique :</label>
                    <input v-model="email" class="inputform" type="email" placeholder="Adresse email de votre personnage" id="email" name="email" required autocomplete="email">
                </div>

                <div class="motdepasse">
                    <!-- Mot de passe -->
                    <label class="required" for="motdepasse">Mot de passe :</label>
                    <input v-model="motdepasse" class="inputform" type="password" placeholder="Mot de passe pour votre personnage" id="motdepasse" name="motdepasse" required autocomplete="new-password">
                </div>

                <div class="confirm-motdepasse">
                    <!-- Confirmation mot de passe -->
                    <label class="required" for="confirm-motdepasse">Confirmer mot de passe :</label>
                    <input v-model="confirmMotdepasse" class="inputform" type="password" placeholder="Confirmez votre mot de passe" id="confirm-motdepasse" name="confirm-motdepasse" required autocomplete="new-password">
                </div>

                <div class="sexe">
                    <!-- Sexe -->
                    <label class="required" for="sexe">Sexe :</label>
                    <select v-model="sexe" id="sexe" name="sexe" required>
                        <option value="masculin">Masculin</option>
                        <option value="féminin">Féminin</option>
                        <option value="non-binaire">Non-binaire</option>
                    </select>
                </div>

                <div class="age">
                    <!-- Âge -->
                    <label class="required" for="age">Âge :</label>
                    <input v-model="age" class="inputform" type="number" placeholder="Âge de votre personnage" id="age" name="age" min="5" max="100" required>
                </div>

                <div class="classe">
                    <!-- Classe -->
                    <label class="required" for="classe">Classe :</label>
                    <select v-model="classeChoisie" id="classe" name="classe" required>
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
                            <input v-model="armeChoisie" type="radio" name="armes" :id="arme.id" :value="arme.id" required/>
                            <label :for="arme.id"> {{ arme.icon }} {{ arme.label }} </label>
                        </div>

                    </fieldset>
                </div>

                <div class="histoire">
                    <!-- Histoire -->
                    <label for="histoire">Décrivez votre histoire tragique :</label>
                    <textarea v-model="histoire" id="histoire" name="histoire" rows="4" placeholder="Ex : renversé par un camion..." maxlength="500"></textarea>
                </div>

            </div>

            <!-- Soumission -->
            <div class="btnSoumission">
                <p>Si vous êtes prêt alors appuyez sur ce bouton :</p>
                <div id="error-msg" style="color: red; margin-bottom: 10px;"></div>
                <button class="submitBtn" type="submit">✨ S’inscrire dans l’Isekai ✨</button>
            </div>

        </form>

    </section>

</main>

<ModalInscription :visible="showModalInscription" @close="showModalInscription = false"/>

</template>

<style scoped>

.section-formulaire {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.formInscriptionIsekai {
    height: 100vh;
    width: 80%;
}

.formIsekai {
    margin: 20px 0px;
    background-image: url(../images/FeuilleIncriptionBackground.jpg);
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
    margin: 170px 50px 0px 50px;
    grid-gap: 15px;
}

.btnSoumission {
    margin: 25px 30px 10px 30px;
}

.submitBtn {
    background: linear-gradient(90deg, #f73434, #7b3af5);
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
}

#armes-options.show {
    max-height: 500px;
    opacity: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    align-items: flex-start;
    margin-left: 45px;
}

#armes-options {
    max-height: 0;
    overflow: hidden;
    opacity: 0;
    transition: max-height 0.4s ease, opacity 0.4s ease;
}

.arme-option label {
    cursor: pointer;
    font-size: 16px;
    display: inline-block;
}



</style>