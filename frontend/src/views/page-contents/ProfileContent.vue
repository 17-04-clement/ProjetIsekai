<script setup>

    import { onMounted, reactive, ref, watch } from 'vue';
    import DeleteAccountModal from '@/components/DeleteAccountModal.vue';
    import { useCurrentUser } from '@/composables/useCurrentUser.js';
    import { useAuth } from '@/composables/useAuth.js';
    import api from '@/services/api.js';

    import { formatKey, getLabel } from '@/utils/helpers.js';

    const { user } = useCurrentUser();
    const { logout } = useAuth();
    const isDeleteAccountModalVisible = ref(false);
    const isGuildCardFlipped = ref(false);
    const gameProgress = ref(null);
    const isGameProgressLoading = ref(true);
    const gameProgressError = ref('');

    const profileFields = ['age', 'genre', 'histoire'];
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

    async function loadGameProgress() {
        isGameProgressLoading.value = true;
        gameProgressError.value = '';

        try {
            const response = await api.get('/game-progress');
            const progress = response.data?.data;
            if (!progress || typeof progress !== 'object') {
                throw new Error('Les données de progression reçues sont invalides.');
            }
            gameProgress.value = progress;
        } catch (requestError) {
            gameProgressError.value = requestError.response?.data?.message
                || requestError.message
                || 'Impossible de charger votre progression.';

            if (requestError.response?.status === 401) {
                await logout();
            }
        } finally {
            isGameProgressLoading.value = false;
        }
    }

    function flipGuildCard() {
        isGuildCardFlipped.value = !isGuildCardFlipped.value;
    }

    onMounted(loadGameProgress);

</script>

<template>

    <!-- Contenu principal de la page profile -->
    <main>

        <section class="profile-content" aria-label="Informations du profil">

            <div
                class="guild-card-scene"
                role="button"
                tabindex="0"
                :aria-pressed="isGuildCardFlipped"
                :aria-label="isGuildCardFlipped ? 'Retourner la carte sur les informations personnelles' : 'Retourner la carte sur les statistiques du personnage'"
                @click="flipGuildCard"
                @keydown.enter.prevent="flipGuildCard"
                @keydown.space.prevent="flipGuildCard"
            >
                <div class="carte-guilde guild-card" :class="{ 'is-flipped': isGuildCardFlipped }">

                    <section class="guild-card-face guild-card-front" :aria-hidden="isGuildCardFlipped">

                        <h2>Carte de guilde</h2>

                        <div class="guild-card-info">

                            <p>
                                <strong class="title-resume">Nom et prénom : </strong>
                                <span class="value-name">{{ formData.nom }} {{ formData.prenom }}</span>
                            </p>

                            <p>
                                <strong class="title-resume">Adresse magique : </strong>
                                <span class="scroll-email-profile value-adresse_magique">{{ formData.adresse_magique }}</span>
                            </p>

                            <template v-for="key in profileFields" :key="key">

                                <p>
                                    <strong class="title-resume">{{ profileLabels[key] || `${formatKey(key)} : ` }}</strong>
                                    <span :class="'value-' + key">{{ getLabel(key, formData[key], formData) || 'Non renseigné' }}</span>
                                </p>

                            </template>

                        </div>

                        <p class="guild-card-hint">Cliquer pour voir les statistiques de votre aventurier</p>

                    </section>

                    <section class="guild-card-face guild-card-back" :aria-hidden="!isGuildCardFlipped">

                        <h2>Vos statistiques de l'isekai !</h2>

                        <div class="guild-card-info">

                            <p>
                                <strong class="title-resume">Niveau :</strong> {{ gameProgress?.level ?? '—' }}
                            </p>

                            <p>
                                <strong class="title-resume">Expérience :</strong> {{ gameProgress?.experience ?? '—' }} XP
                            </p>

                            <p>
                                <strong class="title-resume">PV maximum :</strong> {{ gameProgress?.max_health ?? '—' }}
                            </p>

                            <p>
                                <strong class="title-resume">Attaque :</strong> {{ gameProgress?.attack ?? '—' }}
                            </p>

                            <p>
                                <strong class="title-resume">Défense :</strong> {{ gameProgress?.defense ?? '—' }}
                            </p>

                            <p>
                                <strong class="title-resume">Or :</strong> {{ gameProgress?.gold ?? '—' }} 🪙
                            </p>

                            <p>
                                <strong class="title-resume">Classe :</strong> {{ getLabel('classe', formData.classe) || 'Non renseignée' }}
                            </p>

                            <p>
                                <strong class="title-resume">Arme :</strong> {{ getLabel('arme', formData.arme, formData) || 'Non renseignée' }}
                            </p>

                        </div>

                        <p v-if="isGameProgressLoading" class="progress-message" role="status">Chargement de la progression…</p>
                        <p v-else-if="gameProgressError" class="progress-message" role="alert">{{ gameProgressError }}</p>

                        <p class="guild-card-hint">Cliquer pour revenir à vos informations personnelles</p>

                    </section>

                </div>

            </div>

            <button v-if="gameProgressError" class="retry-progress-button" type="button" :disabled="isGameProgressLoading" @click="loadGameProgress">
                Réessayer de charger la progression
            </button>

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
        max-width: 900px;
        min-width: 0;
        box-sizing: border-box;
        margin: 0 auto;
    }

    .guild-card-scene {
        width: 100%;
        max-width: 650px;
        min-width: 0;
        min-height: 390px;
        margin: 20px auto;
        box-sizing: border-box;
        perspective: 1200px;
        cursor: pointer;
        outline: none;
    }

    .guild-card-scene:focus-visible {
        border-radius: 20px;
        outline: 3px solid #ffe7a3;
        outline-offset: 5px;
    }

    .profile-content .guild-card {
        position: relative;
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        width: 100%;
        min-width: 0;
        min-height: 390px;
        box-sizing: border-box;
        margin: 0px;
        padding: 0px;
        transform-style: preserve-3d;
        transition: transform 0.7s ease;
    }

    .profile-content .guild-card.is-flipped {
        transform: rotateY(180deg);
    }

    .profile-content .guild-card:hover:not(.is-flipped) {
        transform: scale(1.02);
    }

    .profile-content .guild-card.is-flipped:hover {
        transform: rotateY(180deg) scale(1.02);
    }

    .guild-card-face {
        grid-area: 1 / 1;
        display: flex;
        width: 100%;
        min-width: 0;
        box-sizing: border-box;
        flex-direction: column;
        justify-content: center;
        padding: 10px;
        backface-visibility: hidden;
    }

    .guild-card-front {
        transform: rotateY(0deg);
    }

    .guild-card-back {
        transform: rotateY(180deg);
    }

    .guild-card-hint {
        color: #e1d4b4;
        font-size: 0.85rem;
        font-style: italic;
    }

    .progress-message {
        color: #ffd4d4;
        font-size: 0.95rem;
    }

    .retry-progress-button {
        display: block;
        margin: -12px auto 24px;
        padding: 9px 14px;
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 8px;
        background: rgb(0 0 0 / 50%);
        color: #fff;
        font: inherit;
        cursor: pointer;
    }

    .retry-progress-button:focus-visible {
        outline: 3px solid #ffe7a3;
        outline-offset: 3px;
    }

    .guild-card-info {
        display: grid;
        grid-template-columns: 1fr;
        gap: 2px;
    }

    .title-resume {
        font-style: italic;
        color: #e7b307;
        font-weight: bold;
    }

    .guild-card-face p {
        animation: apparition 1s ease-in-out; /* Animation de la carte*/
    }

    .btn-container-update {
        width: 100%;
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
        width: 100%;
        display: flex;
        justify-content: center;
    }

    .btn-delete-account {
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
    }

    .carte-guilde .value-adresse_magique {
        display: block;
        margin-top: 5px;
    }

    .scroll-email-profile {
        display: inline;
        white-space: normal;
        word-break: break-all;
        overflow-wrap: break-word;
    }

    .carte-guilde .value-age {
        margin-top: 5px;
    }

    .carte-guilde .value-genre {
        margin-top: 5px;
    }

    .carte-guilde .value-arme {
        margin-top: 5px;
    }
    
    .carte-guilde .value-classe {
        margin-top: 5px;
    }

    .carte-guilde .value-histoire {
        display: block;
        margin-top: 5px;
    }

    @keyframes apparition {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 640px) {

        .profile-content {
            width: 100%;
            padding: 0 12px;
        }

        .guild-card-scene, .profile-content .guild-card {
            min-height: 430px;
        }

        .guild-card-face {
            padding: 16px;
        }

        .guild-card-face p {
            font-size: small;
        }

        .btn-update-profile {
            display: block;
            width: 80%;
            margin: 10px;
            padding: 10px;
            font-size: small;
            overflow-wrap: anywhere;
        }

        .btn-container-update {
            flex-direction: column;
            width: 100%;
        }

        .btn-container-go-profile-update {
            width: 100%;
            align-items: center;
        }

        .btn-delete-account {
            width: 80%;
            overflow-wrap: anywhere;
            font-size: small;
        }

    }

    @media (prefers-reduced-motion: reduce) {
        .profile-content .guild-card {
            transition-duration: 0.01ms;
        }
    }

</style>
