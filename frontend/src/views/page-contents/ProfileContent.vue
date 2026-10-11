<script setup>

    import { reactive, ref, watch } from 'vue';

    import DeleteAccountModal from '@/components/DeleteAccountModal.vue';
    import { useCurrentUser } from '@/composables/useCurrentUser.js';

    import { formatKey, getLabel } from '@/utils/helpers.js';

    const { user } = useCurrentUser();
    const isDeleteAccountModalVisible = ref(false);

    const profileFields = ['age', 'genre', 'arme', 'classe', 'histoire'];
    const profileLabels = { histoire: 'Votre histoire tragique : ' };

    const formData = reactive({
        nom: "",
        prenom: "",
        adresse_magique: "",
        age: "",
        genre: "",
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
        formData.genre = currentUser.gender;
        formData.arme = currentUser.weapon;
        formData.classe = currentUser.class;
        formData.histoire = currentUser.story;
    }, { immediate: true });

</script>

<template>

    <!-- Contenu principal de la page profile -->
    <main>

        <section class="profile-content" aria-label="Informations du profil">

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

        <div class="btn-container-delete">

            <button class="btn-delete-account" type="button" @click="isDeleteAccountModalVisible = true">
                Supprimer mon compte
            </button>
            
        </div>

        <DeleteAccountModal :visible="isDeleteAccountModalVisible" @close="isDeleteAccountModalVisible = false"/>

    </main>

</template>

<style scoped>

    .profile-content {
        width: 80%;
    }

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

    .btn-container-delete {
        display: flex;
        justify-content: center;
    }

    .btn-delete-account {
        margin: 15px 10px 30px 10px;
        padding: 10px 20px;
        border: 1px solid #ff9b9b;
        border-radius: 8px;
        border: none;
        background: linear-gradient(90deg, #d63031, #8e1b1b);
        color: white;
        font-size: 16px;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .btn-delete-account:hover {
        background: linear-gradient(90deg, #8e1b1b, #d63031);
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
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

    .carte-guilde .value-genre {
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
            max-width: 250px;
            margin: 15px auto;
        }

        .btn-update-profile {
            margin: 10px;
            padding: 10px;
            font-size: small;
        }

        .btn-delete-account {
            font-size: small;
        }

    }

</style>
