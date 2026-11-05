<script setup>

    import { ref, watch } from 'vue';
    import { useRoute } from 'vue-router';

    import { useMonsterDetails } from '@/composables/useMonsterDetails.js';

    import { formatDate } from '@/utils/helpers.js';

    const route = useRoute();

    const { monster, loading, error, loadMonster } = useMonsterDetails();
    
    const failedImageUrl = ref('');

    function handleImageError() {
        failedImageUrl.value = monster.value?.image_url || '';
    }

    watch(
        () => route.params.id,
        (monsterId) => {
            failedImageUrl.value = '';
            loadMonster(monsterId);
        },
        { immediate: true }
    );

</script>

<template>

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

                <p class="details-id">Identifiant : <code>{{ monster.id }}</code></p>

            </header>

            <p class="details-description">{{ monster.description }}</p>

            <dl class="details-facts">

                <div class="details-fact">

                    <dt>Slug</dt>

                    <dd>{{ monster.slug }}</dd>

                </div>

                <div class="details-fact">

                    <dt>Points de vie maximum</dt>

                    <dd>{{ monster.max_health }}</dd>

                </div>

                <div class="details-fact">

                    <dt>Attaque</dt>

                    <dd>{{ monster.attack }}</dd>

                </div>

                <div class="details-fact">

                    <dt>Défense</dt>

                    <dd>{{ monster.defense }}</dd>

                </div>

                <div class="details-fact">

                    <dt>Expérience accordée</dt>

                    <dd>{{ monster.experience_reward }}</dd>

                </div>

                <div class="details-fact">

                    <dt>Créé le</dt>

                    <dd>{{ formatDate(monster.created_at) || 'Date indisponible' }}</dd>

                </div>

                <div class="details-fact">

                    <dt>Dernière modification</dt>

                    <dd>{{ formatDate(monster.updated_at) || 'Aucune date disponible' }}</dd>

                </div>

                <div class="details-fact details-image">

                    <dt>Image du monstre</dt>

                    <dd>
                        <img
                            v-if="monster.image_url && failedImageUrl !== monster.image_url"
                            :src="monster.image_url"
                            :alt="`Image de ${monster.name}`"
                            @error="handleImageError"
                        >
                        <p v-else>
                            {{ monster.image_url ? "L'image du monstre n'a pas pu être chargée." : "Aucune image n'est associée à ce monstre." }}
                        </p>

                    </dd>

                </div>

            </dl>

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
        font-size: clamp(1.7rem, 5vw, 2.5rem);
    }

    .details-id {
        color: #d4e5f5;
    }

    .details-id code {
        color: #fff;
    }

    .details-description {
        white-space: pre-wrap;
    }

    .details-facts {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
        gap: 14px;
        margin: 0;
    }

    .details-fact {
        padding: 14px;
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

    .details-image {
        grid-column: 1 / -1;
    }

    .details-image img {
        max-width: min(100%, 320px);
        max-height: 200px;
        object-fit: contain;
    }

    @media (max-width: 640px) {

        .details-heading {
            flex-direction: column;
        }

    }

</style>
