<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref, watch } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute, useRouter } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useUserDungeonDetails } from '@/composables/dungeons/useUserDungeonDetails.js';
    import { useUserDungeonMonsters } from '@/composables/dungeons/useUserDungeonMonsters.js';
    import { useUserGameProgress } from '@/composables/profile/useUserGameProgress';

    // Importation du/des composant(s) utilisé(s) dans le composant.
    import BaseModal from '@/components/BaseModal.vue';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const route = useRoute();
    const router = useRouter();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        dungeon,
        loading,
        error,
        loadDungeon
    } = useUserDungeonDetails();

    const {
        monsters,
        loading: monstersLoading,
        error: monstersError,
        loadMonsters
    } = useUserDungeonMonsters();

    const {
        userDungeon,
        userDungeonStatsLoading,
        userDungeonStatsError,
        loadUserDungeonStats
    } = useUserGameProgress();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const failedImageUrl = ref('');
    const isStartingCombat = ref(false);
    const showEntryErrorModal = ref(false);
    const entryErrorMessage = ref('');

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function handleDungeonImageError() {
        failedImageUrl.value = dungeon.value?.image_url || '';
    };

    async function enterDungeon() {

        const dungeonId = route.params.id;

        if (!dungeonId || isStartingCombat.value) {
            return;
        }

        isStartingCombat.value = true;
        entryErrorMessage.value = '';

        try {

            await router.push(`/dashboard/game/dungeons/${encodeURIComponent(dungeonId)}/play`);

        } catch (requestError) {

            entryErrorMessage.value = requestError.response?.data?.message || 'Impossible de commencer ce combat. Vérifiez votre connexion et réessayez.';

            showEntryErrorModal.value = true;

        } finally {
            isStartingCombat.value = false;
        }
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(
        () => route.params.id,
        (dungeonId) => {
            failedImageUrl.value = '';
            loadDungeon(dungeonId);
            loadMonsters(dungeonId);
            loadUserDungeonStats(dungeonId);
        },
        { immediate: true }
    );

</script>

<template>

    <!-- Contenu principal de la page d'un détail d'un donjon -->
    <main class="isekai-game">

        <img v-if="dungeon?.image_url && failedImageUrl !== dungeon.image_url"
            class="dungeon-background-image"
            :src="dungeon.image_url"
            alt=""
            aria-hidden="true"
            @error="handleDungeonImageError"
            width="1920"
            height="1080"
        >

        <div
            v-if="dungeon?.image_url && failedImageUrl !== dungeon.image_url"
            class="dungeon-background-overlay"
            aria-hidden="true"
        >
        </div>

        <p v-if="loading" class="details-message" role="status">Chargement du donjon…</p>

        <section v-else-if="error" class="details-message details-error" role="alert">

            <h2>Impossible de charger ce donjon</h2>

            <p>{{ error }}</p>

            <button type="button" class="details-button" @click="loadDungeon(route.params.id)">Réessayer</button>

        </section>

        <div v-else-if="dungeon" class="dungeon-details-container">

            <section class="dungeon" aria-live="polite">

                <div class="dungeon-details-hub">

                    <h1 class="title-dungeon">Bienvenue dans le donjon : {{ dungeon.name }}</h1>

                    <section class="dungeons-details">
                        
                        <div class="dungeons-stats">

                            <p class="text-stats">

                                <strong>Niveau requis : </strong>

                                <span>Niveau {{ dungeon.required_level }}</span>

                            </p>
                            
                            <p class="text-stats">

                                <strong>Récompense en or : </strong>

                                <span>🪙 Entre {{ dungeon.gold_min }} et {{ dungeon.gold_max }} pièces d’or</span>

                            </p>

                            <p class="text-stats">

                                <strong>Description : </strong>

                                <span>{{ dungeon.description }}</span>

                            </p>

                            <div class="text-stats">

                                <strong>Monstres du donjon : </strong>

                                <p v-if="monstersLoading" role="status">Chargement des monstres…</p>

                                <div v-else-if="monstersError" role="alert">

                                    <p>La liste des monstres n’a pas pu être chargée.</p>

                                    <button type="button" class="details-button" @click="loadMonsters(route.params.id)">Réessayer</button>

                                </div>

                                <p v-else-if="monsters.length === 0">Aucun monstre n’est associé à ce donjon pour le moment.</p>

                                <ul v-else class="dungeon-monster-list">

                                    <li class="dungeon-monsters" v-for="monster in monsters" :key="monster.id">

                                        <img v-if="monster.image_url" :src="monster.image_url" :alt="''" loading="lazy" width="48" height="48">
                                        {{ monster.name }}

                                    </li>

                                </ul>

                            </div>

                            <div class="text-stats user-stats">

                                <strong>Vos statistiques dans ce donjon :</strong>

                                <p v-if="userDungeonStatsLoading" role="status">Chargement de vos statistiques…</p>

                                <div v-else-if="userDungeonStatsError" role="alert">

                                    <p>{{ userDungeonStatsError }}</p>

                                    <button
                                        type="button"
                                        class="details-button"
                                        @click="loadUserDungeonStats(route.params.id)"
                                    >
                                        Réessayer
                                    </button>

                                </div>

                                <template v-else>

                                    <span>Victoires : {{ userDungeon?.victory_count ?? 0 }}</span>

                                    <span>Défaites : {{ userDungeon?.defeat_count ?? 0 }}</span>

                                    <span>Nombres d'exploration total : {{ userDungeon?.total_runs_count ?? 0 }}</span>

                                    <span>{{ userDungeon?.explored ? 'Déjà exploré' : 'Pas encore exploré' }}</span>

                                </template>

                            </div>

                        </div>
                        
                    </section>

                    <div class="dungeon-actions">

                        <button
                            type="button"
                            class="enter-dungeon-button"
                            :disabled="isStartingCombat"
                            :aria-busy="isStartingCombat"
                            @click="enterDungeon"
                        >
                            {{ isStartingCombat ? 'Ouverture du donjon…' : '⚔️ Rentrer et jouer dans le donjon !!!' }}
                        </button>

                    </div>

                </div>
                
            </section>

        </div>

        <router-link class="return-button" to="/dashboard/game">Retour à la liste des donjons</router-link>

        <BaseModal
            :visible="showEntryErrorModal"
            title="Impossible d'entrer dans le donjon"
            close-label="Fermer"
            @close="showEntryErrorModal = false"
        >

            <p class="entry-error-message" role="alert">{{ entryErrorMessage }}</p>

            <button type="button" class="entry-error-confirm" @click="showEntryErrorModal = false">
                Compris
            </button>

        </BaseModal>

    </main>

</template>

<style scoped>

    .isekai-game {
        position: relative;
        isolation: isolate;
        display: flex;
        min-height: 100vh;
        min-height: 100svh;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 32px 20px;
        background: #050609;
        color: #fff;
    }

    .dungeon-background-image, .dungeon-background-overlay {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
    }

    .dungeon-background-image {
        z-index: -2;
        object-fit: cover;
    }

    .dungeon-background-overlay {
        z-index: -1;
        background: linear-gradient(135deg, rgb(5 10 8 / 78%), rgb(8 12 10 / 58%));
    }

    .dungeon-details-container {
        width: 100%;
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }

    .dungeon {
        width: min(900px, 100%);
        padding: clamp(18px, 4vw, 40px);
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 20px;
        background: rgb(8 13 11 / 84%);
        box-shadow: 0 18px 55px rgb(0 0 0 / 55%), inset 0 0 30px rgb(255 212 132 / 4%);
        backdrop-filter: blur(5px);
    }

    .dungeon-details-hub {
        width: min(800px, 100%);
        margin: 0 auto;
        color: #fff;
        animation: appear 0.8s ease both;
    }

    .title-dungeon {
        margin: 0 0 28px;
        padding: 0 0 20px;
        border-bottom: 1px solid rgb(255 212 132 / 35%);
        color: #ffd484;
        letter-spacing: 0.04em;
        line-height: 1.25;
        text-shadow: 0 3px 12px rgb(0 0 0 / 80%);
    }

    .dungeons-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 16px;
        width: 100%;
        justify-items: stretch;
        align-items: stretch;
        align-content: center;
        justify-content: center;
        grid-auto-flow: row;
    }

    .dungeon-monster-list {
        display: grid;
        gap: 10px;
        padding: 0;
        list-style: none;
        grid-auto-flow: row;
        width: 100%;
    }

    .dungeon-monster-list a {
        display: flex;
        align-items: center;
        gap: 10px;
        color: #ffe5a3;
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    .dungeon-monster-list img {
        width: 48px;
        height: 48px;
        border-radius: 8px;
        background: rgb(255 255 255 / 10%);
        object-fit: contain;
    }

    .dungeons-details {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        text-align: left;
    }

    .dungeons-details h2 {
        margin: 0 0 4px;
        color: #ffe7b0;
        font-size: 1.2rem;
    }

    .text-stats {
        display: flex;
        margin: 0;
        padding: 10px 8px;
        background: linear-gradient(110deg, rgb(255 255 255 / 7%), rgb(255 255 255 / 3%));
        line-height: 1.6;
        background-color: rgba(255, 255, 255, 0.05);
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        text-align: center;
        transition: transform 0.2s;
        flex-direction: column;
        align-items: center;
        justify-content: space-around;
        overflow-y: overlay;
        max-height: 150px;
    }

    .user-stats {
        grid-column: -1 / 1;
    }

    .dungeon-monsters {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 5px 0px;
    }

    .text-stats:hover {
        transform: translateY(-2px);
        border-color: rgba(255, 255, 255, 0.45);
        background-color: rgba(0, 0, 0, 0.05);
    }

    .dungeons-details strong {
        color: #f4d28f;
    }

    .dungeons-details span {
        display: flex;
        flex-direction: column;
        gap: 8px;
        color: rgb(255 255 255 / 88%);
        overflow-wrap: anywhere;
    }

    .return-button {
        position: static;
        margin-top: 20px;
        padding: 10px 14px;
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 8px;
        background: rgb(0 0 0 / 45%);
        color: white;
        text-decoration: none;
    }

    .dungeon-actions {
        display: flex;
        justify-content: center;
        margin-top: 24px;
    }

    .enter-dungeon-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 48px;
        padding: 12px 20px;
        border: 1px solid #417d3f;
        border-radius: 9px;
        background: linear-gradient(135deg, #3b6e36, #1d4328);
        box-shadow: 0 8px 24px rgb(0 0 0 / 40%), inset 0 1px rgb(255 255 255 / 15%);
        color: #fff4d6;
        font: inherit;
        font-weight: 700;
        text-shadow: 0 1px 3px rgb(0 0 0 / 70%);
        cursor: pointer;
        text-decoration: none;
        transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
    }

    .enter-dungeon-button:hover {
        transform: translateY(-2px);
        border-color: #417d3f;
        background: linear-gradient(135deg, #4b8544, #285b35);
        box-shadow: 0 11px 28px rgb(0 0 0 / 45%), 0 0 18px rgb(255 212 132 / 18%);
    }

    .enter-dungeon-button:disabled {
        cursor: wait;
        opacity: 0.7;
        transform: none;
    }

    .entry-error-message {
        margin: 0 0 18px;
        line-height: 1.6;
    }

    .entry-error-confirm {
        padding: 9px 18px;
        border: 1px solid #ffe7b0;
        border-radius: 8px;
        background: #315b35;
        color: #fff4d6;
        font: inherit;
        cursor: pointer;
    }

    .enter-dungeon-button:focus-visible {
        outline: 3px solid #ffe7b0;
        outline-offset: 4px;
    }

    .return-button:hover {
        background: rgb(255 255 255 / 18%);
    }

    .return-button:focus-visible {
        outline: 3px solid #ffe7b0;
        outline-offset: 4px;
    }

    .details-message {
        display: flex;
        width: min(850px, 90%);
        margin: 5px auto;
        align-items: stretch;
        justify-content: center;
        padding: clamp(20px, 5vw, 42px);
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 18px;
        background: linear-gradient(135deg, rgb(13 32 72 / 94%), rgb(39 74 110 / 92%));
        box-shadow: 0 12px 35px rgb(0 0 0 / 30%);
        color: #f5f7ff;
        flex-direction: column;
    }

    @keyframes appear {
        from {
            opacity: 0;
            transform: translateY(12px);
        }

        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @media (max-width: 600px) {

        .isekai-game {
            justify-content: flex-start;
            padding: 24px 14px;
        }

        .dungeon {
            padding: 22px 16px;
        }

        .title-dungeon {
            margin-bottom: 22px;
            padding-bottom: 16px;
        }

        .dungeons-stats {
            grid-template-columns: 1fr;
            width: 100%;
        }

        .dungeons-details p {
            grid-template-columns: 1fr;
            gap: 5px;
            padding: 14px;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
            animation-duration: 0.01ms;
            transition-duration: 0.01ms;
        }
    }

</style>
