<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute, useRouter } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useAdminAllDungeons } from '@/composables/dungeons/useAdminAllDungeons.js';
    import { useDungeonListFilters } from '@/composables/dungeons/useDungeonListFilters.js';
    import { useAdminTableScroll } from '@/composables/admin/useAdminTableScroll.js';

    // Importation du/des fonction(s) utilitaire(s)
    import { formatDate } from '@/utils/helpers.js';

    // Importation du/des composant(s) utilisé(s) dans le composant.
    import DeleteDungeonModal from '@/components/dungeons/DeleteDungeonModal.vue';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const route = useRoute();
    const router = useRouter();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        dungeons,
        loading,
        error,
        loadDungeons
    } = useAdminAllDungeons();

    const {
        recherche,
        filtreActive,
        triPar,
        ordreTri,
        filteredDungeons,
        toggleSort,
        resetFilters,
        sortIndicator
    } = useDungeonListFilters(dungeons, route, router);

    const collectionContainer = ref(null);
    useAdminTableScroll(collectionContainer, loading, ['admin-dungeon-details', 'admin-manage-dungeon-monsters', 'admin-update_dungeon']);

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const showDeleteModal = ref(false);
    const dungeonSelected = ref(null);
    const dungeonSelectedName = ref(null);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function openDeleteModal(dungeonId, dungeonName) {
        showDeleteModal.value = true;
        dungeonSelected.value = dungeonId;
        dungeonSelectedName.value = dungeonName;
    };

    function openDungeonDetails(event, dungeonId) {
        if (event.target.closest('a, button')) {
            return;
        }

        router.push({
            name: 'admin-dungeon-details',
            params: { id: dungeonId },
            query: route.query
        });
    };

    async function handleDungeonDeleted() {
        await loadDungeons();
    };

</script>

<template>

    <!-- Contenu principal de la page de la liste des donjons -->
    <main>

        <div class="dungeons-list-controls">

            <div class="search-dungeons">

                <label for="Recherche" class="field-label">Rechercher un donjon par son nom : </label>
                
                <input
                    v-model="recherche"
                    class="input-search"
                    type="search"
                    maxlength="75"
                    id="Recherche"
                    name="recherche"
                    autocomplete="off"
                >

            </div>

            <div class="filters-dungeons">

                <label for="filtre-active" class="field-label">Filtrer par accessibilité : </label>

                <select 
                    v-model="filtreActive"
                    class="input-select"
                    id="filtre-active"
                >

                    <option value="">Tous les donjons</option>

                    <option :value="true">Donjons actifs</option>

                    <option :value="false">Donjons inactifs</option>

                </select>

            </div>

            <div class="reset-filters">

                <button type="button" class="reset-button" @click="resetFilters">Réinitialiser</button>

            </div>
            
        </div>

        <div ref="collectionContainer" class="dungeons-collection-container">

            <div class="add-dungeons-container">

                <p class="text-add">Ajouter un nouveau donjon à l'isekai : </p>

                <router-link class="button-add-dungeon" title="Ajouter un donjon" to="add_dungeon">Ajouter un donjon</router-link>

            </div>

            <table class="dungeons-table">

                <thead>

                    <tr>

                        <th :aria-sort="triPar === 'id' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                            <button type="button" class="sort-button" @click="toggleSort('id')">
                                Id <span aria-hidden="true">{{sortIndicator('id')}}</span>
                            </button>

                        </th>

                        <th :aria-sort="triPar === 'name' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                            <button type="button" class="sort-button" @click="toggleSort('name')">
                                Nom <span aria-hidden="true">{{sortIndicator('name')}}</span>
                            </button>

                        </th>

                        <th :aria-sort="triPar === 'required_level' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                            <button type="button" class="sort-button" @click="toggleSort('required_level')">
                                Niveau requis <span aria-hidden="true">{{sortIndicator('required_level')}}</span>
                            </button>

                        </th>

                        <th :aria-sort="triPar === 'created_at' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                            <button type="button" class="sort-button" @click="toggleSort('created_at')">
                                Donjons créé le <span aria-hidden="true">{{sortIndicator('created_at')}}</span>
                            </button>

                        </th>

                        <th>Accessibilité</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    <tr v-if="loading">

                        <td colspan="7">Chargement des donjons…</td>

                    </tr>

                    <tr v-else-if="error">

                        <td colspan="7" role="alert">
                            Impossible de charger les donjons.
                            <button type="button" class="reset-button" @click="loadDungeons">Réessayer</button>
                        </td>

                    </tr>

                    <tr v-for="value in filteredDungeons" :key="value.id" class="dungeon-row" @click="openDungeonDetails($event, value.id)">

                        <td>{{value.id}}</td>

                        <td>{{ value.name }}</td>

                        <td>{{value.required_level}}</td>

                        <td>{{formatDate(value.created_at)}}</td>

                        <td>
                            <span class="status-badge" :class="value.is_active ? 'status-badge-active' : 'status-badge-inactive'">
                                {{ value.is_active ? 'Actif' : 'Inactif' }}
                            </span>
                        </td>

                        <td>

                            <div class="manage-container">

                                <button
                                    @click="openDeleteModal(value.id, value.name)"
                                    title="Supprimer un donjon" class="manage-button"
                                >
                                ❌
                                </button>
                                
                                <router-link
                                    :to="{ name: 'admin-update_dungeon', params: { id: value.id } }"
                                    title="Modifier le donjon" class="manage-button"
                                >
                                    📝
                                </router-link>

                                <router-link
                                    :to="{ name: 'admin-manage-dungeon-monsters', params: { id: value.id }, query: route.query }"
                                    title="Gérer les monstres du donjon"
                                    class="manage-button"
                                >
                                    💀
                                </router-link>

                            </div>

                        </td>

                    </tr>

                    <tr v-if="!loading && !error && filteredDungeons.length === 0">

                        <td colspan="7">Aucun donjon ne correspond à ces critères.</td>

                    </tr>

                </tbody>

            </table>

        </div>

    </main>

    <DeleteDungeonModal
        :visible="showDeleteModal"
        :dungeonId="dungeonSelected"
        :dungeonName="dungeonSelectedName"
        @deleted="handleDungeonDeleted"
        @close="showDeleteModal = false"
    />

</template>

<style scoped>

    .dungeons-list-controls {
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

    .search-dungeons {
        display: flex;
        flex-direction: column;
        flex-wrap: wrap;
        justify-content: flex-start;
        align-content: center;
        align-items: center;
        width: 100%;
    }

    .filters-dungeons {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        gap: 10px;
    }

    .reset-button {
        padding: 5px 10px;
        border: 1px solid #4fa3ff;
        border-radius: 6px;
        color: #dff2ff;
        background: #163b70;
        cursor: pointer;
    }

    .reset-button:hover {
        background: #245b9c;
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

    .status-badge {
        display: inline-block;
        min-width: 5rem;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 0.85rem;
        font-weight: 700;
        letter-spacing: normal;
    }

    .status-badge-active {
        color: #14532d;
        background-color: #bbf7d0;
    }

    .status-badge-inactive {
        color: #7f1d1d;
        background-color: #fecaca;
    }

    .field-label {
        font-style: italic;
        font-weight: bold;
        color: #061a73;
    }

    .dungeons-collection-container {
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

    .dungeons-collection-container::-webkit-scrollbar {
        width: 10px;
    }

    .dungeons-collection-container::-webkit-scrollbar-thumb {
        background: white;
        border: 2px solid #522921;
        border-radius: 4px;
    }

    .add-dungeons-container {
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

    .button-add-dungeon {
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

    .button-add-dungeon::before {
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

    .button-add-dungeon:hover {
        background: linear-gradient(90deg, rgb(67 173 9), rgb(12 51 200));
        transform: scale(1.05);
        transition: transform 0.25s ease, filter 0.25s ease;
    }

    .dungeons-table {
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

    .dungeons-table th {
        background: linear-gradient(to bottom, #163b70, #0b2850);
        color: #dff2ff;
        border: 1px solid #4fa3ff;
        font-weight: 700;
        text-align: left;
        text-shadow: 0 0 5px rgba(120, 210, 255, 0.8);
        box-shadow: inset 0 -2px 0 rgba(100, 190, 255, 0.3);
    }

    .dungeons-table thead th {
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

    .dungeons-table td {
        max-width: 150px;
        padding: 20px 5px;
        color: #f0f7ff;
        border: 1px solid rgba(130, 200, 255, 0.35);
        background: rgba(8, 45, 90, 0.45);
        transition: background-color 0.2s ease, color 0.2s ease, text-shadow 0.2s ease;
    }

    .dungeons-table tbody tr:nth-child(even) td {
        background: rgba(20, 65, 115, 0.5);
    }

    .dungeons-table tbody tr:hover td {
        background: rgba(80, 170, 255, 0.25);
        color: white;
        text-shadow: 0 0 6px rgba(130, 220, 255, 0.9);
        border-color: rgba(130, 220, 255, 0.8);
    }

    .dungeons-table tbody tr {
        transition: transform 0.15s ease, filter 0.15s ease;
    }

    .dungeons-table tbody tr.dungeon-row {
        cursor: pointer;
    }

    .dungeons-table tbody tr:hover {
        transform: scale(1.002);
        filter: drop-shadow(0 0 4px rgba(80, 180, 255, 0.5));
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

        .dungeons-list-controls {
            width: 100%;
        }

        .input-search {
            width: 80%;
        }

        .filters-dungeons {
            flex-direction: column;
        }

        .dungeons-collection-container {
            max-width: 100%;
            width: auto;
            overflow: scroll;
        }

        .dungeons-table th, tr {
            font-size: small;
        }

        .dungeons-table {
            min-width: 600px;
        }

        .add-dungeons-container {
            min-width: 600px;
        }

    }

</style>
