<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute, useRouter } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useUserShopInventory } from '@/composables/game/useUserShopInventory.js';
    import { useShopListFilter } from '@/composables/game/useShopListFilter.js';
    import { useAdminTableScroll } from '@/composables/admin/useAdminTableScroll.js';

    // Importation du/des fonction(s) utilitaire(s)
    import { formatDate } from '@/utils/helpers.js';

    // Importation du/des composant(s) utilisé(s) dans le composant.
    import DeleteShopItemModal from '@/components/game/DeleteShopItemModal.vue';
    import UpdateShopItemModal from '@/components/game/UpdateShopItemModal.vue';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const route = useRoute();
    const router = useRouter();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        shopInventory,
        shopLoading,
        shopError,
        loadShopInventory
    } = useUserShopInventory({ isAdmin: true });

    const {
        recherche,
        triPar,
        ordreTri,
        filteredItems,
        toggleSort,
        resetFilters,
        sortIndicator
    } = useShopListFilter(shopInventory, route, router);

    const collectionContainer = ref(null);
    useAdminTableScroll(collectionContainer, shopLoading, ['admin-shop-item-details']);

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const showDeleteModal = ref(false);
    const showUpdateModal = ref(false);
    const itemSelected = ref(null);
    const itemSelectedName = ref(null);
    const itemSelectedPrice = ref(0);
    const itemSelectedAvailability = ref(false);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function openDeleteModal(itemId, itemName) {
        showDeleteModal.value = true;
        itemSelected.value = itemId;
        itemSelectedName.value = itemName;
    };

    async function handleItemDeleted() {
        await loadShopInventory();
    };

    function openUpdateModal(itemId, itemName, price, isAvailable) {
        showUpdateModal.value = true;
        itemSelected.value = itemId;
        itemSelectedName.value = itemName;
        itemSelectedPrice.value = price;
        itemSelectedAvailability.value = Boolean(Number(isAvailable));
    };

    async function handleItemUpdated() {
        await loadShopInventory();
    };

    function openItemDetails(event, itemId) {

        if (event.target?.closest('a, button')) {
            return;
        }

        router.push({
            name: 'admin-shop-item-details',
            params: { item_id: itemId },
            query: route.query
        });
    };

</script>

<template>

    <!-- Contenu principal de la page de la liste des objets du magasin du jeu -->
    <main>

        <div class="shop-items-list-controls">

            <div class="search-shop-items">

                <label for="shop-item-search" class="field-label">Rechercher un objet du magasin par son nom :</label>
                
                <input
                    v-model="recherche"
                    class="input-search"
                    type="search"
                    maxlength="75"
                    id="shop-item-search"
                    name="recherche"
                    autocomplete="off"
                >

            </div>

            <div class="reset-filters">

                <button type="button" class="reset-button" @click="resetFilters">Réinitialiser</button>

            </div>

        </div>

        <div ref="collectionContainer" class="shop-items-collection-container">

            <div class="add-shop-items-container">
                
                <p class="text-add">Ajouter un nouveau objet à l'isekai : </p>

                <router-link class="button-add-shop-item" title="Ajouter un objet au magasin" :to="{ name: 'admin-add-shop-item' }">
                    Ajouter un objet au magasin
                </router-link>

            </div>

            <table class="shop-items-table">

                <thead>

                    <tr>

                        <th>Image de l'objet</th>

                        <th :aria-sort="triPar === 'name' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                            <button type="button" class="sort-button" @click="toggleSort('name')">
                                Nom de l'objet <span aria-hidden="true">{{ sortIndicator('name') }}</span>
                            </button>

                        </th>

                        <th :aria-sort="triPar === 'price' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                            <button type="button" class="sort-button" @click="toggleSort('price')">
                                Prix de l'objet <span aria-hidden="true">{{ sortIndicator('price') }}</span>
                            </button>

                        </th>

                        <th>Disponibilité</th>

                        <th :aria-sort="triPar === 'created_at' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                            <button type="button" class="sort-button" @click="toggleSort('created_at')">
                                Date de création <span aria-hidden="true">{{ sortIndicator('created_at') }}</span>
                            </button>

                        </th>

                        <th>Actions</th>

                    </tr>

                </thead>
        
                <tbody>

                    <tr v-if="shopLoading">

                        <td colspan="6">Chargement des objets du magasin</td>

                    </tr>

                    <tr v-else-if="shopError">

                        <td colspan="6" role="alert">

                            Impossible de charger les objets du magasin.

                            <button type="button" class="reset-button" @click="loadShopInventory">Réessayer</button>

                        </td>

                    </tr>

                    <template v-else>

                        <tr
                            v-for="value in filteredItems"
                            class="shop-item-row"
                            :key="value.item_id"
                            @click="openItemDetails($event, value.item_id)"
                        >

                            <td>

                                <img
                                    v-if="value.image_url"
                                    class="shop-item-image"
                                    :src="value.image_url"
                                    :alt="`Image de ${value.name}`"
                                    loading="lazy"
                                    width="100"
                                    height="100"
                                >

                                <span v-else>Aucune image</span>

                            </td>

                            <td>

                                <div class="scroll-table">

                                    <router-link
                                        class="details-link"
                                        :to="{ name: 'admin-shop-item-details', params: { item_id: value.item_id }, query: route.query }"
                                    >
                                        {{ value.name }}
                                    </router-link>

                                </div>

                            </td>
                            
                            <td>

                                <div class="scroll-table">
                                    {{ value.price }} pièces d'or 🪙
                                </div>

                            </td>

                            <td>

                                <span :class="Number(value.is_available) === 1 ? 'availability-available' : 'availability-unavailable'">
                                    {{ Number(value.is_available) === 1 ? 'Disponible' : 'Indisponible' }}
                                </span>

                            </td>

                            <td>

                                <div class="scroll-table">
                                    {{ formatDate(value.created_at) }}
                                </div>

                            </td>

                            <td>

                                <div class="manage-container">

                                    <button
                                        title="Supprimer l'objet du magasin"
                                        class="manage-button"
                                        @click="openDeleteModal(value.item_id, value.name)"
                                    >
                                        ❌
                                    </button>
                                    
                                    <button
                                        title="Modifier l'objet du magasin"
                                        class="manage-button"
                                        @click="openUpdateModal(value.item_id, value.name, value.price, value.is_available)"
                                    >
                                        📝
                                    </button>

                                </div>

                            </td>

                        </tr>

                        <tr v-if="filteredItems.length === 0">

                            <td colspan="6">Aucun objet du magasin ne correspond à cette recherche.</td>

                        </tr>

                    </template>

                </tbody>

            </table>
            
        </div>

    </main>

    <DeleteShopItemModal
        :visible="showDeleteModal"
        :itemId="itemSelected"
        :itemName="itemSelectedName"
        :price="itemSelectedPrice"
        :isAvailable="itemSelectedAvailability"
        @deleted="handleItemDeleted"
        @close="showDeleteModal = false"
    />

    <UpdateShopItemModal
        :visible="showUpdateModal"
        :itemId="itemSelected"
        :itemName="itemSelectedName"
        :price="itemSelectedPrice"
        :isAvailable="itemSelectedAvailability"
        @updated="handleItemUpdated"
        @close="showUpdateModal = false"
    />

</template>

<style scoped>

    .shop-items-list-controls {
        width: 80%;
        margin-bottom: 10px;
        padding: 10px;
        background: aliceblue;
        border: 1px solid black;
        border-radius: 6px;
        display: flex;
        justify-content: center;
        flex-direction: column;
        align-items: stretch;
        gap: 5px;
    }

    .search-shop-items {
        display: flex;
        flex-direction: column;
        flex-wrap: wrap;
        justify-content: flex-start;
        align-content: center;
        align-items: center;
        width: 100%;
    }

    .input-search {
        width: 50%;
        color: #f0f7ff;
        padding: 8px;
        margin-top: 8px;
        margin-bottom: 8px;
        border: 1px solid black;
        text-align: center;
        border-radius: 10px;
        background: linear-gradient(135deg, rgba(13, 129, 236, 0.92), rgba(45, 76, 145, 0.92));
    }

    input#Recherche::-webkit-search-cancel-button {
        filter: invert(1);
        cursor: pointer;
    }

    .input-select {
        color: #f0f7ff;
        padding: 8px;
        margin-top: 8px;
        margin-bottom: 8px;
        border: 1px solid #aaa;
        text-align: center;
        border-radius: 10px;
        background: linear-gradient(135deg, rgba(13, 129, 236, 0.92), rgba(45, 76, 145, 0.92));
    }

    .input-select option {
        background-color: #0d81ec;
        color: black;
    }
    
    .field-label {
        font-style: italic;
        font-weight: bold;
        color: #061a73;
    }

    .shop-items-collection-container {
        width: 80%;
        max-height: 500px;
        overflow-y: auto;
        display: flex;
        margin: 5px;
        padding: 20px;
        flex: 1;
        flex-direction: column;
        align-items: stretch;
        background-image: linear-gradient(rgba(20, 30, 60, 0), rgba(20, 30, 60, 0)), url(/images/bois-fond-2.jpg);
        background-repeat: no-repeat;
        background-position: center;
        background-size: cover;
        border: 2px solid white;
        border-radius: 10px;
    }

    .shop-items-collection-container::-webkit-scrollbar {
        width: 10px;
    }

    .shop-items-collection-container::-webkit-scrollbar-thumb {
        background: white;
        border: 2px solid #522921;
        border-radius: 4px;
    }

    .add-shop-items-container {
        margin: 5px 5px 20px;
        padding: 5px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
        background: aliceblue;
    }

    .text-add {
        margin: 4px 4px 10px;
        font-size: 0.9rem;
        font-style: italic;
        font-weight: bold;
        color: #061a73;
    }

    .button-add-shop-item {
        margin: 5px;
        padding: 10px;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        border-radius: 10px;
        color: white;
        text-decoration: none;
        background: linear-gradient(90deg, rgb(12 51 200), rgb(67 173 9));
    }

    .button-add-shop-item::before {
        content: "+";
        display: inline-flex;
        width: 1.25rem;
        height: 1.25rem;
        align-items: center;
        justify-content: center;
        border: 2px solid currentColor;
        border-radius: 50%;
        font-size: 1rem;
        font-weight: 700;
        line-height: 1;
    }

    .button-add-shop-item:hover {
        background: linear-gradient(90deg, rgb(67 173 9), rgb(12 51 200));
        transform: scale(1.05);
        transition: transform 0.25s ease, filter 0.25s ease;
    }

    .shop-items-table {
        width: auto;
        max-width: 100%;
        border-collapse: separate;
        border: 2px solid #4fa3ff;
        font-size: 1rem;
        letter-spacing: 1px;
        background: linear-gradient(135deg, rgba(13, 129, 236, 0.92), rgba(45, 76, 145, 0.92)); /* Fond légèrement magique */
        box-shadow: 0 0 8px rgba(79, 163, 255, 0.8), 0 0 20px rgba(79, 163, 255, 0.35), inset 0 0 15px rgba(255, 255, 255, 0.08); /* Effet lumineux */
        border-radius: 6px;
        overflow: hidden;
        table-layout: fixed; 
    }

    .shop-items-table th {
        background: linear-gradient(to bottom, #163b70, #0b2850);
        color: #dff2ff;
        border: 1px solid #4fa3ff;
        font-weight: 700;
        text-align: left;
        text-shadow: 0 0 5px rgba(120, 210, 255, 0.8);
        box-shadow: inset 0 -2px 0 rgba(100, 190, 255, 0.3);
    }

    .shop-items-table thead th {
        padding: 5px;
        text-align: center;
    }

    .sort-button {
        margin: 5px 0px;
        display: inline;
        width: auto;
        padding: 5px;
        border: 0;
        color: inherit;
        background: transparent;
        font: inherit;
        text-shadow: inherit;
        cursor: pointer;
    }

    .sort-button span {
        display: inline-block;
        min-width: 1em;
        margin-left: 4px;
    }

    .sort-button:focus-visible, .reset-button:focus-visible {
        outline: 2px solid white;
        outline-offset: 2px;
    }

    .shop-items-table td {
        max-width: 150px;
        padding: 20px 5px;
        color: #f0f7ff;
        border: 1px solid rgba(130, 200, 255, 0.35);
        background: rgba(8, 45, 90, 0.45);
        transition: background-color 0.2s ease, color 0.2s ease, text-shadow 0.2s ease;
    }

    .shop-items-table tbody tr:nth-child(even) td {
        background: rgba(20, 65, 115, 0.5);
    }

    .shop-items-table tbody tr:hover td {
        background: rgba(80, 170, 255, 0.25);
        color: white;
        text-shadow: 0 0 6px rgba(130, 220, 255, 0.9);
        border-color: rgba(130, 220, 255, 0.8);
    }

    .shop-items-table tbody tr {
        transition: transform 0.15s ease, filter 0.15s ease;
    }

    .shop-items-table tbody tr.shop-item-row {
        cursor: pointer;
    }

    .shop-items-table tbody tr:hover {
        transform: scale(1.002);
        filter: drop-shadow(0 0 4px rgba(80, 180, 255, 0.5));
    }

    .details-link {
        color: inherit;
        font-weight: 700;
        text-decoration-color: rgb(255 231 163 / 65%);
        text-underline-offset: 3px;
    }

    .details-link:hover,
    .details-link:focus-visible {
        color: #ffe7a3;
        text-decoration-thickness: 2px;
    }

    .reset-button {
        padding: 5px 10px;
        border: 1px solid #4fa3ff;
        border-radius: 6px;
        color: #dff2ff;
        background: #163b70;
        cursor: pointer;
    }

    .shop-item-image {
        max-width: 100px;
        max-height: 100px;
        object-fit: contain;
    }

    .scroll-table {
        overflow-x: auto; 
        white-space: nowrap;
    }

    /* Pour personnaliser la barre de scroll sur Chrome/Safari */
    .scroll-table::-webkit-scrollbar {
        height: 4px;
    }

    .scroll-table::-webkit-scrollbar-thumb {
        background: #ccc;
        border-radius: 4px;
    }

    .manage-button {
        font-size: 15px;
        margin: 5px;
        padding: 6px;
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 8px;
        background-color: dodgerblue;
        color: white;
        text-decoration: none;
    }

    .manage-button:hover {
        background-color: white;
        transform: scale(1.05);
        transition: transform 0.25s ease, filter 0.25s ease;
    }

    .manage-container {
        display: flex;
        flex-direction: row;
        justify-content: center;
    }

    .availability-available {
        color: #86efac;
        font-weight: 700;
    }

    .availability-unavailable {
        color: #fca5a5;
        font-weight: 700;
    }
    
    @media (max-width: 640px) {

        .shop-items-list-controls {
            width: 100%;
        }

        .input-search {
            width: 80%;
        }

        .filters-shop-items {
            flex-direction: column;
        }

        .shop-items-collection-container {
            max-width: 100%;
            width: auto;
            overflow: scroll;
        }

        .shop-items-table th, tr {
            font-size: small;
        }

        .shop-items-table {
            min-width: 600px;
        }

        .shop-add-items-container {
            min-width: 600px;
        }

    }

</style>
