<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref, watch } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useAdminMonsterDetails } from '@/composables/monsters/useAdminMonsterDetails.js';
    import { useAdminMonsterLoots } from '@/composables/monsters/useAdminMonsterLoots.js';

    // Importation du/des fonction(s) utilitaire(s)
    import { formatDate } from '@/utils/helpers.js';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const route = useRoute();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const { monster, loading, error, loadMonster } = useAdminMonsterDetails();
    const { loots, loading: lootsLoading, error: lootsError, loadLoots } = useAdminMonsterLoots();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const failedImageUrl = ref('');

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function handleImageError() {
        failedImageUrl.value = monster.value?.image_url || '';
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(
        () => route.params.id,
        (monsterId) => {
            failedImageUrl.value = '';
            loadMonster(monsterId);
            loadLoots(monsterId);
        },
        { immediate: true }
    );

</script>

<template>

    <!-- Contenu principal de la page de détails d'un monstre en mode administrateur -->
    <main class="monster-details-page">

        <p v-if="loading" class="details-message" role="status">Chargement du monstre…</p>

        <section v-else-if="error" class="details-message details-error" role="alert">

            <h2>Impossible de charger ce monstre</h2>

            <p>{{ error }}</p>

            <button type="button" class="details-button" @click="loadMonster(route.params.id)">Réessayer</button>

        </section>

        <article v-else-if="monster" class="monster-details-card">

            <header class="details-heading">

                <div>

                    <p class="details-eyebrow">Monstre de l’Isekai</p>

                    <h2>{{ monster.name }}</h2>

                </div>

                <div>

                    <p class="details-id">Identifiant : <code>{{ monster.id }}</code></p>

                    <p class="details-id">Slug : <code>{{ monster.slug  }}</code></p>

                    <p :class="monster.is_available ? 'availability-available' : 'availability-unavailable'">{{ monster.is_available ? 'Disponible dans le jeu' : 'Indisponible dans le jeu' }}</p>

                </div>

            </header>

            <p class="details-description">{{ monster.description }}</p>

            <div class="details-facts">

                <div class="details-fact">

                    <dt>Date de création</dt>

                    <dd>{{ formatDate(monster.created_at) || 'Aucune date disponible' }}</dd>

                </div>

                <div class="details-fact">

                    <dt>Dernière modification</dt>

                    <dd>{{ formatDate(monster.updated_at) || 'Aucune date disponible' }}</dd>

                </div>

            </div>

            <div class="details-fact details-img-stats">

                <div class="details-image">

                    <dt>Image du monstre</dt>

                    <dd>

                        <img
                            v-if="monster.image_url && failedImageUrl !== monster.image_url"
                            :src="monster.image_url"
                            :alt="`Image de ${monster.name}`"
                            @error="handleImageError"
                            width="200"
                            height="150"
                        >

                        <p v-else>{{ monster.image_url ? "L'image du monstre n'a pas pu être chargée." : "Aucune image n'est associée à ce monstre." }}</p>

                    </dd>

                </div>

                <div class="stats-container">

                    <div class="details-fact">

                        <dt>PV maximum</dt>

                        <dd>{{ monster.max_health ? monster.max_health : '' }}</dd>

                    </div>

                    <div class="details-fact">

                        <dt>Attaque</dt>

                        <dd>{{ monster.attack ? monster.attack : '' }}</dd>

                    </div>

                    <div class="details-fact">

                        <dt>Défense</dt>

                        <dd>{{ monster.defense ? monster.defense : '' }}</dd>

                    </div>

                    <div class="details-fact">

                        <dt>Expérience accordée</dt>

                        <dd>{{ monster.experience_reward ? monster.experience_reward : '' }}</dd>

                    </div>

                </div>

            </div>

            <div class="monster-details-actions">

                <div>

                    <h3>Butin(s) associé à ce monstre</h3>

                    <p v-if="lootsLoading" role="status">Chargement du loot…</p>

                    <div v-else-if="lootsError" role="alert">

                        <p>La liste des butins n’a pas pu être chargée.</p>

                        <button type="button" class="details-button" @click="loadLoots(route.params.id)">Réessayer</button>

                    </div>

                    <p v-else-if="loots.length === 0">Aucun butin n’est associé à ce monstre pour le moment.</p>

                    <ul class="monsters-loots-list" v-else>

                        <li class="monsters-loot" v-for="loot in loots" :key="loot.id">

                            <img
                                v-if="loot.image_url"
                                :src="loot.image_url"
                                :alt="''"
                                loading="lazy"
                                width="60"
                                height="60"
                            >

                            {{ loot.name }}

                        </li>

                    </ul>

                </div>

            </div>

        </article>

    </main>

</template>

<style scoped>

    .monster-details-page {
        width: min(850px, 90%);
        margin: 20px auto;
    }

    .monster-details-card, .details-message {
        display: flex;
        width: 100%;
        box-sizing: border-box;
        margin: 5px auto;
        padding: clamp(20px, 5vw, 25px);
        flex-direction: column;
        gap: 18px;
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 18px;
        background: linear-gradient(135deg, rgb(13 32 72 / 94%), rgb(39 74 110 / 92%));
        box-shadow: 0 12px 35px rgb(0 0 0 / 30%);
        color: #f5f7ff;
    }

    .details-message {
        align-items: center;
        text-align: center;
    }

    .availability-available {
        color: #b7f7c5;
    }

    .availability-unavailable {
        color: #ffb3b3;
    }

    .details-error {
        border-color: rgb(255 135 135 / 70%);
        background: linear-gradient(135deg, rgb(72 18 28 / 96%), rgb(98 34 44 / 94%));
    }

    .details-button {
        min-height: 44px;
        padding: 10px 18px;
        border: 1px solid rgb(255 255 255 / 55%);
        border-radius: 9px;
        background: rgb(0 0 0 / 28%);
        color: #fff;
        font: inherit;
        font-weight: 700;
        cursor: pointer;
    }

    .details-heading {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 18px;
    }

    .details-eyebrow {
        text-align: start;
        margin: 0 0 8px;
        color: #a8d8ff;
        font-size: 0.85rem;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
    }

    .details-heading h2 {
        margin: 0;
        color: #ffe7a3;
        font-size: xx-large;
        font-weight: 700;
    }

    .details-id {
        color: #d4e5f5;
    }

    .details-id code {
        color: #fff;
    }

    .details-description {
        padding: 10px;
        border: 1px solid rgb(168 216 255 / 25%);
        border-radius: 12px;
        background: rgb(255 255 255 / 6%);
        font-weight: bolder;
        max-height: 90px;
        overflow-y: overlay;
        white-space: pre-wrap;
    }

    .details-facts {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 14px;
        margin: 0;
    }

    .details-fact {
        padding: 10px;
        border: 1px solid rgb(168 216 255 / 25%);
        border-radius: 12px;
        background: rgb(255 255 255 / 6%);
    }

    .details-fact dt {
        margin-bottom: 6px;
        color: #a8d8ff;
        font-size: 0.9rem;
        font-weight: 700;
    }

    .details-fact dd {
        margin: 0;
        overflow-wrap: anywhere;
    }

    .details-image img {
        max-width: min(100%, 200px);
        max-height: 150px;
        object-fit: contain;
    }

    .monsters-loot img {
        object-fit: contain;
    }

    .monster-details-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        flex-direction: row;
        align-content: center;
        align-items: center;
    }

    .monsters-loots-list {
        margin : 10px 0 0;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
    }

    .monsters-loot {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 10px;
    }

    .details-img-stats {
        display: flex;
        justify-content: space-evenly;
        align-items: center;
        gap: 20px;
    }

    .stats-container {
        display: grid;
        grid-auto-flow: row;
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
    }

    @media (max-width: 640px) {

        .details-img-stats {
            flex-direction: column;
        }

        .details-heading {
            flex-direction: column;
        }

    }

</style>
