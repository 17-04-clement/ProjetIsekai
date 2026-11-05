<script setup>

    import { ref, watch } from 'vue';
    import { useRoute } from 'vue-router';

    import { useAdminLootDetails } from '@/composables/useAdminLootDetails.js';

    import { formatDate } from '@/utils/helpers.js';

    const route = useRoute();

    const { loot, loading, error, loadLoot } = useAdminLootDetails();
    
    const failedImageUrl = ref('');

    function handleImageError() {
        failedImageUrl.value = loot.value?.image_url || '';
    }

    watch(
        () => route.params.id,
        (lootId) => {
            failedImageUrl.value = '';
            loadLoot(lootId);
        },
        { immediate: true }
    );

</script>

<template>

    <main class="loot-details-page">

        <p v-if="loading" class="details-message" role="status">Chargement du loot…</p>

        <section v-else-if="error" class="details-message details-error" role="alert">

            <h2>Impossible de charger ce loot</h2>

            <p>{{ error }}</p>

            <button type="button" class="details-button" @click="loadLoot(route.params.id)">Réessayer</button>

        </section>

        <article v-else-if="loot" class="loot-details-card">

            <header class="details-heading">

                <div>

                    <p class="details-eyebrow">Loot de l’Isekai</p>

                    <h2>{{ loot.name }}</h2>

                </div>

                <p class="details-id">Identifiant : <code>{{ loot.id }}</code></p>

            </header>

            <p class="details-description">{{ loot.description }}</p>

            <dl class="details-facts">

                <div class="details-fact">

                    <dt>Slug</dt>

                    <dd>{{ loot.slug }}</dd>

                </div>

                <div class="details-fact">

                    <dt>Créé le</dt>

                    <dd>{{ formatDate(loot.created_at) || 'Date indisponible' }}</dd>

                </div>

                <div class="details-fact">

                    <dt>Dernière modification</dt>

                    <dd>{{ formatDate(loot.updated_at) || 'Aucune date disponible' }}</dd>

                </div>

                <div class="details-fact details-image">

                    <dt>Image du loot</dt>

                    <dd>
                        <img
                            v-if="loot.image_url && failedImageUrl !== loot.image_url"
                            :src="loot.image_url"
                            :alt="`Image de ${loot.name}`"
                            @error="handleImageError"
                        >
                        <p v-else>
                            {{ loot.image_url ? "L'image du loot n'a pas pu être chargée." : "Aucune image n'est associée à ce loot." }}
                        </p>
                    </dd>

                </div>

            </dl>

        </article>

    </main>

</template>

<style scoped>

    .loot-details-page {
        width: min(850px, 90%);
        margin: 20px auto;
    }

    .loot-details-card, .details-message {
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
