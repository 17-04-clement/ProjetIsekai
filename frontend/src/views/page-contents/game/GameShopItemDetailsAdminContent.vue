<script setup>

    // Importation des fonctions et variables nécessaires depuis Vue.
    import { ref, watch } from 'vue';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    import { useRoute } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useUserShopInventory } from '@/composables/game/useUserShopInventory.js';

    // Importation du/des fonction(s) utilitaire(s)
    import { formatDate } from '@/utils/helpers.js';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const route = useRoute();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        itemShopSelected,
        itemLoading,
        shopError,
        getSelectedItemShopInventory
    } = useUserShopInventory({ isAdmin: true, autoLoad: false });

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const failedImageUrl = ref('');

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function handleImageError() {
        failedImageUrl.value = itemShopSelected.value?.image_url || '';
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(
        () => route.params.item_id,
        (itemId) => {
            failedImageUrl.value = '';
            itemShopSelected.value = null;
            getSelectedItemShopInventory(itemId);
        },
        { immediate: true }
    );

</script>

<template>

    <main class="shop-item-details-page">

        <p v-if="itemLoading" class="details-message" role="status">Chargement de l’objet du magasin…</p>

        <section v-else-if="shopError" class="details-message details-error" role="alert">

            <h2>Impossible de charger cet objet du magasin</h2>

            <p>{{ shopError }}</p>

            <button type="button" class="details-button" @click="getSelectedItemShopInventory(route.params.item_id)">
                Réessayer
            </button>

        </section>

        <article v-else-if="itemShopSelected" class="shop-item-details-card">

            <header class="details-heading">

                <div>

                    <p class="details-eyebrow">Objet du magasin de l’Isekai</p>

                    <h2>{{ itemShopSelected.name }}</h2>

                </div>

                <div class="details-summary">

                    <p :class="Number(itemShopSelected.is_available) === 1 ? 'availability-available' : 'availability-unavailable'">
                        {{ Number(itemShopSelected.is_available) === 1 ? 'Disponible à l’achat' : 'Indisponible à l’achat' }}
                    </p>

                    <p class="details-id">Identifiant de l’objet : <code>{{ itemShopSelected.item_id }}</code></p>

                </div>

            </header>

            <p class="details-description">{{ itemShopSelected.description || 'Aucune description disponible.' }}</p>

            <dl class="details-facts">

                <div class="details-fact">

                    <dt>Prix</dt>

                    <dd>{{ itemShopSelected.price }} pièces d’or 🪙</dd>

                </div>

                <div class="details-fact">

                    <dt>Ajouté au magasin le</dt>

                    <dd>{{ formatDate(itemShopSelected.created_at) || 'Date indisponible' }}</dd>

                </div>

                <div class="details-fact">

                    <dt>Dernière modification</dt>

                    <dd>{{ formatDate(itemShopSelected.updated_at) || 'Aucune date disponible' }}</dd>

                </div>

                <div class="details-fact details-image">

                    <dt>Image de l’objet</dt>

                    <dd>

                        <img
                            v-if="itemShopSelected.image_url && failedImageUrl !== itemShopSelected.image_url"
                            :src="itemShopSelected.image_url"
                            :alt="`Image de ${itemShopSelected.name}`"
                            @error="handleImageError"
                            width="220"
                            height="180"
                        >

                        <p v-else>{{ itemShopSelected.image_url ? "L'image de l'objet n'a pas pu être chargée." : "Aucune image n'est associée à cet objet." }}</p>

                    </dd>

                </div>

            </dl>

        </article>

    </main>

</template>

<style scoped>

    .shop-item-details-page {
        width: min(850px, 90%);
        margin: 20px auto;
    }

    .shop-item-details-card,
    .details-message {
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
        font-size: xx-large;
        font-weight: 700;
    }

    .details-summary {
        text-align: right;
    }

    .details-id {
        color: #d4e5f5;
    }

    .details-id code {
        color: #fff;
    }

    .availability-available {
        color: #bbf7d0;
        font-weight: 700;
    }

    .availability-unavailable {
        color: #fecaca;
        font-weight: 700;
    }

    .details-description {
        padding: 10px;
        border: 1px solid rgb(168 216 255 / 25%);
        border-radius: 12px;
        background: rgb(255 255 255 / 6%);
        font-weight: bolder;
        max-height: 70px;
        overflow-y: overlay;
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
        max-width: min(100%, 220px);
        max-height: 180px;
        object-fit: contain;
    }

    @media (max-width: 640px) {

        .details-heading {
            flex-direction: column;
        }

        .details-summary {
            text-align: left;
        }

    }

</style>
