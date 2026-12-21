<script setup>

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRouter } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useUserAllMonsters } from '@/composables/monsters/useUserAllMonsters.js';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const router = useRouter();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        monsters,
        loading,
        error,
        loadMonsters
    } = useUserAllMonsters();

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function openMonster(monsterId) {
        router.push({
            name: 'user-monster-details',
            params: { id: monsterId }
        });
    };

</script>

<template>

    <main class="bestiary-page">

        <header class="bestiary-heading">

            <p class="bestiary-eyebrow">Guide de l’aventurier</p>

            <h1>Bestiaire</h1>

            <p>Les créatures connues de ce monde, réunies dans un seul grimoire.</p>

        </header>

        <p v-if="loading" class="bestiary-message" role="status">Le grimoire s’ouvre…</p>

        <section v-else-if="error" class="bestiary-message bestiary-error" role="alert">

            <h2>Le bestiaire est momentanément inaccessible</h2>

            <p>La liste des monstres n’a pas pu être chargée.</p>

            <button type="button" class="bestiary-return" @click="loadMonsters">Réessayer</button>

        </section>

        <p v-else-if="monsters.length === 0" class="bestiary-message">
            Aucune créature n’a encore été consignée dans le bestiaire.
        </p>

        <section v-else class="monster-grid" aria-label="Liste des monstres">

            <button
                v-for="monster in monsters"
                :key="monster.id"
                type="button"
                class="monster-card"
                @click="openMonster(monster.id)"
            >

                <img
                    v-if="monster.image_url"
                    :src="monster.image_url"
                    :alt="`Image de ${monster.name}`"
                    loading="lazy"
                    width="300"
                    height="120"
                >

                <span v-else class="monster-placeholder" aria-hidden="true">❔</span>

                <span class="monster-name">{{ monster.name }}</span>

                <span class="monster-prompt">Consulter la fiche</span>

            </button>

        </section>

        <router-link class="bestiary-return" :to="{ name: 'isekai-game' }">Retour à l’aventure</router-link>

    </main>

</template>

<style scoped>

    .bestiary-page {
        display: flex;
        min-height: 100vh;
        padding: 10px;
        background: linear-gradient(rgb(0 0 0 / 40%), rgb(0 0 0 / 40%)), #050609 url(/images/PaysageIsekai_4.jpg) center / cover fixed no-repeat;
        color: #fff;
        text-align: center;
        flex-direction: column;
        align-items: center;
        justify-content: space-around;
    }

    .bestiary-heading, .bestiary-message, .monster-grid {
        width: min(1000px, 100%);
        margin: 0 auto 10px;
    }

    .bestiary-heading {
        padding: 10px;
        border: 1px solid rgb(255 255 255 / 25%);
        border-radius: 18px;
        background: rgb(0 0 0 / 78%);
    }

    .bestiary-heading h1 {
        margin: 8px 0;
        color: #ffe5a3;
    }

    .bestiary-eyebrow {
        color: #ffb700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
    }

    .monster-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 10px;
    }

    .monster-card {
        display: flex;
        min-height: 220px;
        padding: 16px;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        border: 1px solid rgb(255 255 255 / 28%);
        border-radius: 16px;
        background: rgb(0 0 0 / 78%);
        color: inherit;
        font: inherit;
        cursor: pointer;
        transition: transform 0.2s ease, border-color 0.2s ease;
    }

    .monster-card:hover, .monster-card:focus-visible {
        transform: translateY(-4px);
        border-color: #ffe5a3;
    }

    .monster-card img, .monster-placeholder {
        display: grid;
        width: 100%;
        height: 100px;
        place-items: center;
        border-radius: 10px;
        background: rgb(255 255 255 / 8%);
        object-fit: contain;
    }

    .monster-placeholder {
        font-size: 2rem;
    }

    .monster-name {
        color: #ffe5a3;
        font-weight: 700;
    }

    .monster-prompt {
        color: #d7e5f5;
        font-size: 0.9rem;
    }

    .bestiary-message {
        box-sizing: border-box;
        padding: 24px;
        border: 1px solid rgb(255 255 255 / 25%);
        border-radius: 16px;
        background: rgb(0 0 0 / 78%);
    }

    .bestiary-error {
        border-color: rgb(255 135 135 / 70%);
    }

    .bestiary-return {
        display: inline-block;
        padding: 10px 16px;
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 8px;
        background: rgb(0 0 0 / 65%);
        color: #fff;
        text-decoration: none;
    }

    .bestiary-return:hover, .bestiary-return:focus-visible {
        background: rgb(255 255 255 / 18%);
    }

</style>
