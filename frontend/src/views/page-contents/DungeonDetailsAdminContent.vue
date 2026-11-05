<script setup>

    import { ref, watch } from 'vue';
    import { useRoute } from 'vue-router';

    import { useAdminDungeonDetails } from '@/composables/useAdminDungeonDetails.js';

    import { formatDate } from '@/utils/helpers.js';

    const route = useRoute();

    const { dungeon, loading, error, loadDungeon } = useAdminDungeonDetails();

    const failedImageUrl = ref('');

    function handleDungeonImageError() {
        failedImageUrl.value = dungeon.value?.image_url || '';
    }

    watch(
        () => route.params.id,
        (dungeonId) => {
            failedImageUrl.value = '';
            loadDungeon(dungeonId);
        },
        { immediate: true }
    );

</script>

<template>

    <!-- Contenu principal de la page de la liste des donjons -->
    <main class="dungeon-details-page">

        <p v-if="loading" class="details-message" role="status">Chargement du donjon…</p>

        <section v-else-if="error" class="details-message details-error" role="alert">

            <h2>Impossible de charger ce donjon</h2>

            <p>{{ error }}</p>

            <button type="button" class="details-button" @click="loadDungeon(route.params.id)">Réessayer</button>

        </section>

        <article v-else-if="dungeon" class="dungeon-details-card">

            <div class="dungeon-details-heading">

                <div>

                    <p class="dungeon-eyebrow">Donjon de l’Isekai</p>

                    <h2>{{ dungeon.name }}</h2>

                </div>

                <div>

                    <p class="dungeon-state">
                        État du donjon : 
                        <span class="status-badge" :class="dungeon.is_active ? 'status-badge-active' : 'status-badge-inactive'">
                            {{ dungeon.is_active ? 'Actif' : 'Inactif' }}
                        </span>
                    </p>

                    <p class="dungeon-id">Identifiant : <code>{{ dungeon.id }}</code></p>

                </div>

            </div>

            <p class="dungeon-description">{{ dungeon.description }}</p>

            <dl class="dungeon-facts">

                <div class="dungeon-fact">

                    <dt>Niveau requis</dt>
                    <dd>{{ dungeon.required_level }}</dd>

                </div>

                <div class="dungeon-fact">

                    <dt>Récompense en or</dt>
                    <dd>🪙 {{ dungeon.gold_min }} à {{ dungeon.gold_max }}</dd>

                </div>
                
                <div class="dungeon-fact">

                    <dt>Créé le</dt>
                    <dd>{{ formatDate(dungeon.created_at) || 'Date indisponible' }}</dd>

                </div>

                <div class="dungeon-fact">

                    <dt>Dernière modification</dt>
                    <dd>{{ formatDate(dungeon.updated_at) || 'Aucune date disponible' }}</dd>

                </div>

                <div class="dungeon-fact dungeon-image">
                    
                    <dt>Image de fond associée au donjon</dt>
                    <dd class="dungeon-image-value">
                        <img
                            v-if="dungeon.image_url && failedImageUrl !== dungeon.image_url"
                            class="dungeon-image-preview"
                            :src="dungeon.image_url"
                            :alt="`Image de fond du donjon ${dungeon.name}`"
                            @error="handleDungeonImageError"
                        >
                        <p v-else class="dungeon-image-fallback">
                            {{ dungeon.image_url ? "L'image du donjon n'a pas pu être chargée." : "Aucune image n'est associée à ce donjon." }}
                        </p>
                    </dd>

                </div>

            </dl>

        </article>

    </main>

</template>

<style scoped>

    .dungeon-details-page {
        width: min(850px, 90%);
        margin: 20px auto;
    }

    .dungeon-details-card, .details-message {
        display: flex;
        width: 100%;
        box-sizing: border-box;
        margin: 5px auto;
        align-items: stretch;
        justify-content: center;
        padding: clamp(20px, 5vw, 25px);
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 18px;
        background: linear-gradient(135deg, rgb(13 32 72 / 94%), rgb(39 74 110 / 92%));
        box-shadow: 0 12px 35px rgb(0 0 0 / 30%);
        color: #f5f7ff;
        flex-direction: column;
    }

    .dungeon-details-heading {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 18px;
    }

    .dungeon-eyebrow {
        margin: 0 0 8px;
        color: #a8d8ff;
        font-size: 0.85rem;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
    }

    .dungeon-details-heading h2 {
        margin: 0;
        color: #ffe7a3;
        font-size: clamp(1.7rem, 5vw, 2.5rem);
    }

    .details-message {
        gap: 14px;
        text-align: center;
    }

    .details-message h2, .details-message p {
        margin: 0;
    }

    .details-error {
        border-color: rgb(255 135 135 / 70%);
        background: linear-gradient(135deg, rgb(72 18 28 / 96%), rgb(98 34 44 / 94%));
    }

    .details-button {
        align-self: center;
        min-height: 44px;
        padding: 10px 18px;
        border: 1px solid rgb(255 255 255 / 55%);
        border-radius: 9px;
        background: rgb(0 0 0 / 28%);
        color: #fff;
        font: inherit;
        font-weight: 700;
        cursor: pointer;
        transition: background-color 0.2s ease, transform 0.2s ease;
    }

    .details-button:hover {
        transform: translateY(-1px);
        background: rgb(255 255 255 / 14%);
    }

    .details-button:focus-visible {
        outline: 3px solid #ffe7a3;
        outline-offset: 3px;
    }

    .dungeon-state {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
    }

    .dungeon-id {
        margin: 10px 0 0;
        color: #d4e5f5;
    }

    .dungeon-id code {
        color: #fff;
    }

    .status-badge {
        margin: 5px;
        padding: 6px 12px;
        border-radius: 999px;
        font-size: 0.9rem;
        font-weight: 700;
    }

    .status-badge-active {
        background: #bbf7d0;
        color: #14532d;
    }

    .status-badge-inactive {
        background: #fecaca;
        color: #7f1d1d;
    }

    .dungeon-description {
        margin: 30px 0;
        color: #f0f4fa;
        font-size: 1.1rem;
        line-height: 1.8;
        white-space: pre-wrap;
    }

    .dungeon-facts {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1rem;
    }

    .dungeon-image {
        grid-column: 1 / span 3;
        order: 4;
        display: block;
    }

    .dungeon-fact {
        padding: 16px;
        border: 1px solid rgb(255 255 255 / 20%);
        border-radius: 12px;
        background: rgb(0 0 0 / 20%);
    }

    .dungeon-fact dt {
        color: #b9dfff;
        font-size: 0.9rem;
        font-weight: 700;
    }

    .dungeon-fact dd {
        margin: 8px 0 0;
        color: #fff;
    }

    .dungeon-image-value {
        min-width: 0;
    }

    .dungeon-image-preview {
        display: block;
        width: 100%;
        max-height: 320px;
        border: 1px solid rgb(255 255 255 / 25%);
        border-radius: 9px;
        background: rgb(0 0 0 / 25%);
        object-fit: contain;
        position: static;
        opacity: 1;
        max-width: 300px;
        margin: 0px auto;
    }

    .dungeon-image-fallback {
        margin: 0;
        color: #d4e5f5;
        font-style: italic;
        overflow-wrap: anywhere;
    }

    .dungeon-details-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 12px;
        margin-top: 28px;
    }

    .details-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 10px 16px;
        border: 1px solid rgb(255 255 255 / 40%);
        border-radius: 9px;
        color: #fff;
        font: inherit;
        text-decoration: none;
        cursor: pointer;
    }

    .details-button-primary {
        background: linear-gradient(90deg, #1545bd, #388d32);
    }

    .details-button-secondary {
        background: rgb(0 0 0 / 25%);
    }

    .details-button:hover {
        filter: brightness(1.15);
    }

    @media (max-width: 520px) {

        .dungeon-state {
            flex-direction: column;
        }
        
        .dungeon-details-heading {
            flex-direction: column;
        }

        .dungeon-state {
            align-items: flex-start;
        }

    }

</style>
