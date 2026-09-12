<script setup>

    import { ref } from 'vue';

    import { useUpdateProfile } from '@/composables/useUpdateProfile.js';

    const formRef = ref(null);
    const { form, error_message, handleUpdateProfile } = useUpdateProfile(formRef);

    // Remettre l'erreur à null lorsque l'utilisateur modifie les champs du formulaire
    function resetErrorMessage() {
        error_message.value = null;
    }

</script>

<template>

    <!-- Contenu principal de la page de mise à jour du profile -->
    <main>

        <section>

            <div class="carte-guilde fiche-personnage">

                <h3>Modifier votre profil</h3>

                <p>Modifier vos informations personnelles pour montrer votre vraie identité dans le monde d'Isekai.</p>

                <form @submit.prevent="handleUpdateProfile" class="formIsekai formUpdateProfileIsekai" ref="formRef">

                    <div class="update-container">

                        <div class="nom">
                            <!-- Nom -->
                            <label class="required" for="nom">Nom :</label>
                            <input v-model="form.lastname" @input="resetErrorMessage" class="inputform" type="text" maxlength="30" placeholder="Nom de votre personnage" id="nom" name="nom" required autocomplete="name">
                        </div>
                        
                        <div class="prenom">
                            <!-- Prénom -->
                            <label class="required" for="prenom">Prénom :</label>
                            <input v-model="form.firstname" @input="resetErrorMessage" class="inputform" type="text" maxlength="30" placeholder="Prénom de votre personnage" id="prenom" name="prenom" required autocomplete="given-name">
                        </div>

                        <div class="email">
                            <!-- Email -->
                            <label class="required" for="email">Adresse magique :</label>
                            <input v-model="form.email" @input="resetErrorMessage" class="inputform" type="email" maxlength="75" placeholder="Adresse email de votre personnage" id="email" name="email" required autocomplete="email">
                        </div>

                        <div class="age">
                            <!-- Âge -->
                            <label class="required" for="age">Âge :</label>
                            <input v-model="form.age" @input="resetErrorMessage" class="inputform" type="number" maxlength="3" placeholder="Âge de votre personnage" id="age" name="age" min="5" max="100" required>
                        </div>

                    </div>

                    <button class="btn-updateProfile buttonUpdateProfile" type="submit"> Mettre à jour votre profil !</button>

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
        margin: 40px 90px 15px 90px;
    }

    .update-container {
        margin: 30px 50px 30px 50px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        grid-gap: 15px;
    }

    .password-container {
        margin: 30px 50px;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
    }

    .password-container > div:last-of-type {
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
