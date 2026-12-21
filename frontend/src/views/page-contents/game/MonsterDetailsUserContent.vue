<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref, watch } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useUserMonsterDetails } from '@/composables/monsters/useUserMonsterDetails.js';
    import { useUserMonsterLoots } from '@/composables/monsters/useUserMonsterLoots.js';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const route = useRoute();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        monster,
        loading,
        error,
        loadMonster
    } = useUserMonsterDetails();

    const {
        loots,
        loading: lootsLoading,
        error: lootsError,
        loadLoots
    } = useUserMonsterLoots();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const failedImageUrl = ref('');
    const failedLootImages = ref([]);

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(
        () => route.params.id,
        (monsterId) => {
            failedImageUrl.value = '';
            failedLootImages.value = [];
            loadMonster(monsterId);
            loadLoots(monsterId);
        },
        { immediate: true }
    );

</script>

<template>

    <!-- Contenu principal de la page d'un détail du monstre du bestiare du jeu -->
    <main class="monster-details-page">

        <p v-if="loading" class="details-message" role="status">La fiche du monstre se prépare…</p>

        <section v-else-if="error" class="details-message details-error" role="alert">

            <h1>Impossible de charger cette fiche</h1>
            
            <p>{{ error }}</p>

            <button type="button" class="details-return" @click="loadMonster(route.params.id)">Réessayer</button>

        </section>

        <article v-else-if="monster" class="monster-card">

            <img
                v-if="monster.image_url && failedImageUrl !== monster.image_url"
                class="monster-image"
                :src="monster.image_url"
                :alt="`Image de ${monster.name}`"
                @error="failedImageUrl = monster.image_url"
                width="180"
                height="180"
            >

            <h1>{{ monster.name }}</h1>

            <p class="monster-description">{{ monster.description || 'Aucune description connue.' }}</p>

            <dl class="monster-stats">

                <div>

                    <dt>Points de vie</dt>

                    <dd>{{ monster.max_health }}</dd>

                </div>

                <div>

                    <dt>Attaque</dt>

                    <dd>{{ monster.attack }}</dd>

                </div>

                <div>

                    <dt>Défense</dt>

                    <dd>{{ monster.defense }}</dd>

                </div>

                <div>

                    <dt>Expérience obtenue</dt>

                    <dd>{{ monster.experience_reward }}</dd>

                </div>

            </dl>

            <section class="monster-loots" aria-labelledby="monster-loots-title">

                <h2 id="monster-loots-title">Butins possibles</h2>

                <p v-if="lootsLoading" role="status">Recherche des butins…</p>

                <div v-else-if="lootsError" role="alert">

                    <p>Les butins de ce monstre n’ont pas pu être chargés.</p>

                    <button type="button" class="details-return" @click="loadLoots(route.params.id)">Réessayer</button>

                </div>

                <p v-else-if="loots.length === 0">Aucun butin n’est associé à ce monstre pour le moment.</p>

                <ul v-else class="loot-list">

                    <li v-for="loot in loots" :key="loot.id" class="loot-card">

                        <img
                            v-if="loot.image_url && !failedLootImages.includes(loot.id)"
                            :src="loot.image_url"
                            :alt="`Image de ${loot.name}`"
                            loading="lazy"
                            @error="failedLootImages.push(loot.id)"
                            width="80"
                            height="80"
                        >

                        <span class="loot-info">

                            <strong>{{ loot.name }}</strong>

                            <span v-if="loot.description">{{ loot.description }}</span>

                            <span>Chance d’obtention : {{ loot.drop_chance }} %</span>

                            <span>Quantité : {{ loot.quantity_min }} à {{ loot.quantity_max }}</span>

                        </span>

                    </li>

                </ul>

            </section>

        </article>

        <router-link class="details-return" :to="{ name: 'user-bestiary' }">Retour au bestiaire</router-link>

    </main>

</template>

<style scoped>

    .monster-details-page {
        display: flex;
        min-height: 100vh;
        box-sizing: border-box;
        padding: 28px 20px;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 18px;
        background: linear-gradient(rgb(0 0 0 / 40%), rgb(0 0 0 / 40%)), #050609 url('/images/PaysageIsekai_4.jpg') center / cover fixed no-repeat;
        color: #fff;
        text-align: center;
    }

    .monster-card, .details-message {
        width: min(900px, 100%);
        box-sizing: border-box;
        padding: clamp(22px, 5vw, 42px);
        border: 1px solid rgb(255 255 255 / 32%);
        border-radius: 18px;
        background: rgb(0 0 0 / 82%);
        box-shadow: 0 12px 40px rgb(0 0 0 / 45%);
    }

    .monster-card h1 {
        color: #ffe5a3;
    }

    .monster-image {
        width: min(100%, 360px);
        max-height: 240px;
        object-fit: contain;
    }

    .monster-description {
        line-height: 1.5;
        white-space: pre-wrap;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;
        padding: 10px;
        border: 1px solid rgb(255 255 255 / 20%);
        border-radius: 10px;
        background: rgb(255 255 255 / 8%);
        max-height: 110px;
        overflow-y: overlay;
    }

    .monster-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(145px, 1fr));
        gap: 12px;
        margin: 24px 0 0;
        font-size: large;
    }

    .monster-stats div {    
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        padding: 10px;
        border: 1px solid rgb(255 255 255 / 20%);
        border-radius: 10px;
        background: rgb(255 255 255 / 8%);
    }

    .monster-stats dt {
        color: #ffe5a3;
        font-weight: 700;
    }

    .monster-stats dd {
        margin: 8px 0 0;
    }

    .monster-loots {
        margin-top: 28px;
        text-align: left;
    }

    .monster-loots h2 {
        color: #ffe5a3;
        text-align: center;
    }

    .loot-list {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
        gap: 12px;
        margin: 16px 0 0;
        padding: 0;
        list-style: none;
    }

    .loot-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
        gap: 10px;
        padding: 8px;
        border: 1px solid rgb(255 255 255 / 20%);
        border-radius: 10px;
        background: rgb(255 255 255 / 8%);
    }

    .loot-card img {
        border-radius: 8px;
        background: rgb(0 0 0 / 25%);
        object-fit: contain;
    }

    .loot-info {
        display: flex;
        min-width: 0;
        flex-direction: column;
        gap: 5px;
        overflow-wrap: anywhere;
    }

    .loot-info strong {
        align-self: center;
        color: #ffe5a3;
    }

    .details-error {
        border-color: rgb(255 135 135 / 70%);
    }

    .details-return {
        padding: 10px 16px;
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 8px;
        background: rgb(0 0 0 / 65%);
        color: #fff;
        font: inherit;
        text-decoration: none;
        cursor: pointer;
    }

    .details-return:hover, .details-return:focus-visible {
        background: rgb(255 255 255 / 18%);
    }

</style>
