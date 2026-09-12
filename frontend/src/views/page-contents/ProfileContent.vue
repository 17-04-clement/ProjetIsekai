<script setup>

    import { reactive, watch } from 'vue';

    import { useCurrentUser } from '@/composables/useCurrentUser.js';

    import { formatKey, getLabel } from '@/utils/helpers.js';

    const { user } = useCurrentUser();

    const formData = reactive({
        nom: "",
        prenom: "",
        adresse_magique: "",
        sexe: "",
        age: "",
        arme: "",
        classe: "",
        histoire: "",
    });

    watch(user, (currentUser) => {
        if (!currentUser) {
            return;
        }

        formData.nom = currentUser.lastname;
        formData.prenom = currentUser.firstname;
        formData.adresse_magique = currentUser.email;
        formData.sexe = currentUser.sex;
        formData.age = currentUser.age;
        formData.arme = currentUser.weapon;
        formData.classe = currentUser.class;
        formData.histoire = currentUser.story;
    }, { immediate: true });

</script>

<template>

    <!-- Contenu principal de la page profile -->
    <main>

        <section>

            <div class="carte-guilde" id="fiche-personnage">

                <!-- Affichage personnalisé pour Nom et Prénom -->
                <p>
                    <strong class="titleResume">Nom et Prénom :</strong> {{ formatKey(formData.nom) }} {{ formatKey(formData.prenom) }}
                </p>

                <!-- Boucle pour le reste des infos (en excluant nom et prenom) -->
                <template v-for="(value, key) in formData" :key="key">

                    <p v-if="key !== 'nom' && key !== 'prenom' && key !== 'motdepasse'">
                        <strong class="titleResume">{{ formatKey(key) }} :</strong> {{ getLabel(key, value, formData) }}
                    </p>
                    
                </template>

            </div>

        </section>

        <div class="btn-container-update">

            <div class="btn-container-go-profile-update">
                <router-link to="/dashboard/profile/update_profile" class="btn-updateProfile">Modifier le profil</router-link>
            </div>

            <div class="btn-container-go-profile-update">
                <router-link to="/dashboard/profile/update_password" class="btn-updateProfile">Modifier le mot de passe</router-link>
            </div>

        </div>

    </main>

</template>

<style scoped>

    .btn-container-update {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
    }

    .btn-container-go-profile-update {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
    }

    .btn-updateProfile{
        margin: 15px 10px 30px 10px;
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

    .submitBtn {
        background: linear-gradient(90deg, #f73434, #7b3af5);
    }

    .submitBtn:hover {
        background: linear-gradient(90deg, #7b3af5, #f73434);
        transform: scale(1.05); /*Fait un peu agrandir le bouton quand on passe la souris dessus */
    }

    #fiche-personnage p {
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
        color: #ffd700; /* doré façon “magique” */
    }

    .carte-guilde .email {
        font-style: italic;
        font-size: 1rem; /* Légèrement augmenté */
        color: #eee;
    }

    .carte-guilde .histoire {
        font-style: italic;
        color: #ff9999; /* rose pastel pour le fun */
    }

    .titleResume {
        color: #e7b307;
        font-weight: bold;
    }

    @keyframes apparition {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
    }

</style>
