<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute, useRouter } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useAllLoots } from '@/composables/loots/useAllLoots.js';
    import { useLootListFilter } from '@/composables/loots/useLootListFilter.js';

    // Importation du/des fonction(s) utilitaire(s)
    import { formatDate } from '@/utils/helpers.js';

    // Importation du/des composant(s) utilisé(s) dans le composant.
    import DeleteLootModal from '@/components/loots/DeleteLootModal.vue';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const route = useRoute();
    const router = useRouter();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const { loots, loading, error, loadLoots } = useAllLoots();
    const { recherche, triPar, ordreTri, filteredLoots, toggleSort, resetFilters, sortIndicator } = useLootListFilter(loots, route, router);

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const showDeleteModal = ref(false);
    const lootSelected = ref(null);
    const lootSelectedName = ref(null);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function openDeleteModal(lootId, lootName) {
        showDeleteModal.value = true;
        lootSelected.value = lootId;
        lootSelectedName.value = lootName;
    }

    async function handleLootDeleted() {
        await loadLoots();
    }

    function openLootDetails(event, lootId) {
        if (event.target?.closest('a, button')) {
            return;
        }

        router.push({
            name: 'admin-loot-details',
            params: { id: lootId },
            query: route.query
        });
    }

</script>

<template>

    <!-- Contenu principal de la page de la liste des loots -->
    <main>

        <div class="loots-list-controls">

            <div class="search-loots">

                <label for="loot-search" class="field-label">Rechercher un loot par son nom ou son identifiant :</label>
                
                <input
                    v-model="recherche"
                    class="input-search"
                    type="search"
                    maxlength="75"
                    id="loot-search"
                    name="recherche"
                    autocomplete="off"
                >

            </div>

            <div class="reset-filters">

                <button type="button" class="reset-button" @click="resetFilters">Réinitialiser</button>

            </div>

        </div>

        <div class="loots-collection-container">

            <div class="add-loots-container">
                
                <p class="text-add">Ajouter un nouveau butin à l'isekai : </p>

                <router-link class="button-add-loot" title="Ajouter un loot" :to="{ name: 'admin-add_loot' }">Ajouter un butin</router-link>

            </div>

            <table class="loots-table">

                <thead>

                    <tr>

                        <th :aria-sort="triPar === 'slug' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                            <button type="button" class="sort-button" @click="toggleSort('slug')">
                                Identifiant <span aria-hidden="true">{{ sortIndicator('slug') }}</span>
                            </button>

                        </th>

                        <th :aria-sort="triPar === 'name' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                            <button type="button" class="sort-button" @click="toggleSort('name')">
                                Nom du butin <span aria-hidden="true">{{ sortIndicator('name') }}</span>
                            </button>

                        </th>

                        <th>Image du butin</th>

                        <th :aria-sort="triPar === 'created_at' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                            <button type="button" class="sort-button" @click="toggleSort('created_at')">
                                Date de création <span aria-hidden="true">{{ sortIndicator('created_at') }}</span>
                            </button>

                        </th>

                        <th>Actions</th>

                    </tr>

                </thead>
        
                <tbody>

                    <tr v-if="loading">

                        <td colspan="5">Chargement des loots…</td>

                    </tr>

                    <tr v-else-if="error">

                        <td colspan="5" role="alert">
                            Impossible de charger les loots.
                            <button type="button" class="reset-button" @click="loadLoots">Réessayer</button>
                        </td>

                    </tr>

                    <template v-else>

                        <tr
                            v-for="value in filteredLoots"
                            class="loot-row"
                            :key="value.id"
                            @click="openLootDetails($event, value.id)"
                        >

                            <td>

                                <div class="scroll-table">
                                    {{ value.slug }}
                                </div>

                            </td>

                            <td>

                                <div class="scroll-table">

                                    <router-link
                                        class="details-link"
                                        :to="{ name: 'admin-loot-details', params: { id: value.id }, query: route.query }"
                                    >
                                        {{ value.name }}
                                    </router-link>

                                </div>

                            </td>

                            <td>

                                <img
                                    v-if="value.image_url"
                                    class="loot-image"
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
                                    {{ formatDate(value.created_at) }}
                                </div>

                            </td>

                            <td>

                                <div class="manage-container">

                                    <button
                                        title="Supprimer un butin"
                                        class="manage-button"
                                        @click="openDeleteModal(value.id, value.name)"
                                    >
                                        ❌
                                    </button>
                                    
                                    <router-link
                                        :to="{ name: 'admin-update_loot', params: { id: value.id } }"
                                        title="Modifier le butin"
                                        class="manage-button"
                                    >
                                        📝
                                    </router-link>

                                </div>

                            </td>

                        </tr>

                        <tr v-if="filteredLoots.length === 0">

                            <td colspan="5">Aucun loot ne correspond à cette recherche.</td>

                        </tr>

                    </template>

                </tbody>

            </table>
            
        </div>

    </main>

    <DeleteLootModal
        :visible="showDeleteModal"
        :lootId="lootSelected"
        :lootName="lootSelectedName"
        @deleted="handleLootDeleted"
        @close="showDeleteModal = false"
    />

</template>

<style scoped>

    .loots-list-controls {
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

    .search-loots {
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

    .loots-collection-container {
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

    .loots-collection-container::-webkit-scrollbar {
        width: 10px;
    }

    .loots-collection-container::-webkit-scrollbar-thumb {
        background: white;
        border: 2px solid #522921;
        border-radius: 4px;
    }

    .add-loots-container {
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

    .button-add-loot {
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

    .button-add-loot::before {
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

    .button-add-loot:hover {
        background: linear-gradient(90deg, rgb(67 173 9), rgb(12 51 200));
        transform: scale(1.05);
        transition: transform 0.25s ease, filter 0.25s ease;
    }

    .loots-table {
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

    .loots-table th {
        background: linear-gradient(to bottom, #163b70, #0b2850);
        color: #dff2ff;
        border: 1px solid #4fa3ff;
        font-weight: 700;
        text-align: left;
        text-shadow: 0 0 5px rgba(120, 210, 255, 0.8);
        box-shadow: inset 0 -2px 0 rgba(100, 190, 255, 0.3);
    }

    .loots-table thead th {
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

    .loots-table td {
        max-width: 150px;
        padding: 20px 5px;
        color: #f0f7ff;
        border: 1px solid rgba(130, 200, 255, 0.35);
        background: rgba(8, 45, 90, 0.45);
        transition: background-color 0.2s ease, color 0.2s ease, text-shadow 0.2s ease;
    }

    .loots-table tbody tr:nth-child(even) td {
        background: rgba(20, 65, 115, 0.5);
    }

    .loots-table tbody tr:hover td {
        background: rgba(80, 170, 255, 0.25);
        color: white;
        text-shadow: 0 0 6px rgba(130, 220, 255, 0.9);
        border-color: rgba(130, 220, 255, 0.8);
    }

    .loots-table tbody tr {
        transition: transform 0.15s ease, filter 0.15s ease;
    }

    .loots-table tbody tr.loot-row {
        cursor: pointer;
    }

    .loots-table tbody tr:hover {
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

    .loot-image {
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
    
    @media (max-width: 640px) {

        .loots-list-controls {
            width: 100%;
        }

        .input-search {
            width: 80%;
        }

        .filters-loots {
            flex-direction: column;
        }

        .loots-collection-container {
            max-width: 100%;
            width: auto;
            overflow: scroll;
        }

        .loots-table th, tr {
            font-size: small;
        }

        .loots-table {
            min-width: 600px;
        }

        .add-loots-container {
            min-width: 600px;
        }

    }

</style>
