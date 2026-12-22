<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { onMounted } from 'vue';

    // Importation du/des composable(s) pour le composant.
    import { useUserUpdateProfile } from '@/composables/profile/useUserUpdateProfile.js';

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        form,
        error_message,
        isProfileLoading,
        isProfileLoaded,
        profileSucessMessage,
        loadProfile,
        handleUpdateProfile
    } = useUserUpdateProfile();

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function resetErrorMessage() {
        error_message.value = '';
        profileSucessMessage.value = '';
    };

    // Déclaration de la gestion du cycle de vie du composant.
    onMounted(loadProfile);

</script>

<template>

    <!-- Contenu principal de la page de mise à jour du profile -->
    <main>

        <section>

            <div class="carte-guilde fiche-personnage">

                <h3>Modifier votre profil</h3>

                <p>Modifier vos informations personnelles pour montrer votre vraie identité dans le monde d'Isekai.</p>

                <p v-if="isProfileLoading" role="status">Chargement de votre profil…</p>

                <button v-if="!isProfileLoaded && !isProfileLoading" type="button" @click="loadProfile">
                    Réessayer le chargement du profil
                </button>

                <form v-if="isProfileLoaded" @submit.prevent="handleUpdateProfile">

                    <div class="update-container">

                        <div class="nom">

                            <label class="required" for="nom">Nom :</label>

                            <input
                                v-model="form.lastname"
                                @input="resetErrorMessage"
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
                                v-model="form.firstname"
                                @input="resetErrorMessage"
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
                                @input="resetErrorMessage"
                                class="input-form"
                                type="email"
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
                                @input="resetErrorMessage"
                                class="input-form"
                                type="number" maxlength="3"
                                placeholder="Âge de votre personnage"
                                id="age"
                                name="age"
                                min="5"
                                max="100"
                                required
                            >

                        </div>

                    </div>

                    <button class="btn-update-profile" type="submit">Mettre à jour votre profil !</button>

                </form>

                {{ console.log(profileSucessMessage) }}
                <p v-if="profileSucessMessage" class="success-message" role="status" aria-live="polite">{{ profileSucessMessage }}</p>

                <div v-if="error_message">

                    <p class="error-message">{{ error_message }}</p>

                </div>

            </div>

        </section>

    </main>

</template>

<style scoped>

    .fiche-personnage p {
        font-size: 1rem;
        margin-bottom: 15px;
        animation: apparition 1s ease-in-out; /* Animation de la carte*/
    }

    .btn-container-back-dashboard {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
    }

    .success-message {
        margin: 10px 20px;
        padding: 10px 14px;
        border: 1px solid #8ef0a1;
        border-radius: 8px;
        background: rgb(10 88 32 / 85%);
        color: #fff;
        font-weight: 700;
        text-align: center;
    }

    .error-message {
        font-size: 1rem;
        color: red;
        font-weight: bold;
        margin-top: 10px;
        text-align: center;
    }

    .update-container {
        margin: 15px 20px 20px 20px;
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

    label.required::before {
        content: "* ";
        color: rgb(2, 35, 83);
    }

    label {
        margin-top: 15px;
        font-style: italic;
        font-weight: bold;
        color: #e7b307;
    }

    .input-form, select, textarea {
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

    @keyframes apparition {

        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
 
    }

    @media (max-width: 640px) {

        .fiche-personnage p {
            font-size: small;
        }

        label {
            font-size: small;
        }

        .input-form {
            font-size: small;
            margin-top: 0px;
            margin-bottom: 0px;
            padding: 5px;
        }
        
        .btn-update-profile {
            font-size: x-small;
        }

    }

</style>
