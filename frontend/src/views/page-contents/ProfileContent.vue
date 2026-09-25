<script setup>

    import { reactive, watch } from 'vue';

    import { useCurrentUser } from '@/composables/useCurrentUser.js';

    import { formatKey, getLabel } from '@/utils/helpers.js';

    const { user } = useCurrentUser();

    const profileFields = ['age', 'sexe', 'arme', 'classe', 'histoire'];
    const profileLabels = { histoire: 'Votre histoire tragique : ' };

    const formData = reactive({
        nom: "",
        prenom: "",
        adresse_magique: "",
        age: "",
        sexe: "",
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
        formData.age = currentUser.age;
        formData.sexe = currentUser.sex;
        formData.arme = currentUser.weapon;
        formData.classe = currentUser.class;
        formData.histoire = currentUser.story;
    }, { immediate: true });

</script>

<template>

    <!-- Contenu principal de la page profile -->
    <main>

        <section>

            <div class="carte-guilde fiche-personnage">

                <!-- Affichage personnalisé pour Nom et Prénom -->
                <p>
                    <strong class="title-resume">Nom et Prénom : </strong>
                    <span class="value-name">{{ formData.nom }} {{ formData.prenom }}</span>
                </p>

                <p class="profile-email">
                    <strong class="title-resume">Adresse magique : </strong>
                    <span class="scroll-email-profile value-adresse_magique">{{ formData.adresse_magique }}</span>
                </p>

                <template v-for="key in profileFields" :key="key">
                    <p>
                        <strong class="title-resume">{{ profileLabels[key] || `${formatKey(key)} : ` }}</strong>
                        <span :class="'value-' + key">{{ getLabel(key, formData[key], formData) }}</span>
                    </p>
                </template>

            </div>

        </section>

        <div class="btn-container-update">

            <div class="btn-container-go-profile-update">
                <router-link to="/dashboard/profile/update_profile" class="btn-update-profile">Modifier le profil</router-link>
            </div>

            <div class="btn-container-go-profile-update">
                <router-link to="/dashboard/profile/update_password" class="btn-update-profile">Modifier le mot de passe</router-link>
            </div>

        </div>

    </main>

</template>

<style scoped>

    .title-resume {
        font-style: italic;
        color: #e7b307;
        font-weight: bold;
    }

    .fiche-personnage p {
        font-size: 1rem;
        margin-bottom: 15px;
        animation: apparition 1s ease-in-out; /* Animation de la carte*/
    }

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

    .carte-guilde .value-name {
        margin-top: 5px;
        font-size: large;
        color: red;
    }

    .carte-guilde .value-adresse_magique {
        display: block;
        margin-top: 5px;
        font-size: large;
        color: orange;
    }

    .scroll-email-profile {
        overflow-x: auto;
        white-space: nowrap;
    }

    .carte-guilde .value-age {
        margin-top: 5px;
        font-size: large;
        color: yellow;
    }

    .carte-guilde .value-sexe {
        margin-top: 5px;
        font-size: large;
        color: green;
    }

    .carte-guilde .value-arme {
        margin-top: 5px;
        font-size: large;
        color: rgb(52, 117, 238);
    }
    
    .carte-guilde .value-classe {
        margin-top: 5px;
        font-size: large;
        color: blue;
    }

    .carte-guilde .value-histoire {
        display: block;
        margin-top: 5px;
        font-size: large;
        color: violet;
    }

    @keyframes apparition {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 640px) {

        .fiche-personnage p {
            font-size: small;
        }

        .carte-guilde {
            max-width: 350px;
            margin: 15px auto;
        }

        .btn-update-profile {
            margin: 10px;
            padding: 10px;
            font-size: small;
        }

    }

</style>
