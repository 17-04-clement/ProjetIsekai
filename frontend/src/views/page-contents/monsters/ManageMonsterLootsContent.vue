<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref, watch } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useMonsterLootListFilters } from '@/composables/monsters/useMonsterLootListFilters.js';
    import { useAdminMonsterDetails } from '@/composables/monsters/useAdminMonsterDetails.js';
    import { useAdminMonsterLoots } from '@/composables/monsters/useAdminMonsterLoots.js';

    // Importation du/des composant(s) utilisé(s) dans le composant.
    import DeleteMonsterLootModal from '@/components/monsters/DeleteMonsterLootModal.vue';
    import UpdateMonsterLootModal from '@/components/monsters/UpdateMonsterLootModal.vue';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const route = useRoute();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        monster,
        loading: monsterLoading,
        error: monsterError,
        loadMonster
    } = useAdminMonsterDetails();

    const {
        loots,
        loading: lootsLoading,
        error: lootsError,
        loadLoots
    } = useAdminMonsterLoots();

    const {
        recherche,
        triPar,
        ordreTri,
        filteredLoots,
        toggleSort,
        resetFilters,
        sortIndicator
    } = useMonsterLootListFilters(loots);

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const showDeleteModal = ref(false);
    const showUpdateModal = ref(false);
    const selectedLoot = ref(null);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function openDeleteModal(loot) {
        selectedLoot.value = loot;
        showDeleteModal.value = true;
    };

    function openUpdateModal(loot) {
        selectedLoot.value = loot;
        showUpdateModal.value = true;
    };

    async function refreshLoots() {
        await loadLoots(route.params.id);
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(
        () => route.params.id,
        (monsterId) => {
            loadMonster(monsterId);
            loadLoots(monsterId);
        },
        { immediate: true }
    );

</script>

<template>

    <!-- Contenu principal de la page de la liste des butins du monstre -->
    <main>

        <div class="monster-loots-container">

            <div class="monster-container">

                <div class="monster-title-container">

                    <p v-if="monsterLoading">Chargement des monstres du donjon…</p>

                    <div v-else-if="monsterError"> Impossible de charger les monstres du donjon.

                        <button type="button" class="reset-button" @click="loadMonster(route.params.id)">Réessayer</button>

                    </div>

                    <h1 v-else class="title-monster">Monstre : {{ monster.name }}</h1>

                </div>
                
                <div class="add-association-container">

                    <p class="text-add">Associer un nouveau butin à ce monstre :</p>

                    <router-link
                        :to="{ name: 'admin-add-monster-loot', params: { id: route.params.id }, query: route.query }"
                        class="button-add-association"
                        title="Ajouter des butins à ce monstre"
                    >
                        Ajouter un butin au monstre
                    </router-link>

                </div>

                <div class="monster-loots-controls">

                    <label for="monster-loots-search" class="field-label">Rechercher par nom du butin ou chance de drop :</label>

                    <input
                        v-model="recherche"
                        class="input-search"
                        type="search"
                        id="monster-loots-search"
                        maxlength="75"
                        autocomplete="off"
                    >

                    <button type="button" class="reset-button" @click="resetFilters">Réinitialiser</button>

                </div>

                <table class="monster-loots-table">

                    <thead>

                        <tr>

                            <th>Id du Monstre</th>

                            <th :aria-sort="triPar === 'name' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                                <button type="button" class="sort-button" @click="toggleSort('name')">
                                    Butin associé <span aria-hidden="true">{{ sortIndicator('name') }}</span>
                                </button>

                            </th>

                            <th :aria-sort="triPar === 'drop_chance' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                                <button type="button" class="sort-button" @click="toggleSort('drop_chance')">
                                    Chance de drop <span aria-hidden="true">{{ sortIndicator('drop_chance') }}</span>
                                </button>

                            </th>

                            <th :aria-sort="triPar === 'quantity_min' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                                <button type="button" class="sort-button" @click="toggleSort('quantity_min')">
                                    Quantité min. <span aria-hidden="true">{{ sortIndicator('quantity_min') }}</span>
                                </button>

                            </th>

                            <th :aria-sort="triPar === 'quantity_max' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                                <button type="button" class="sort-button" @click="toggleSort('quantity_max')">
                                    Quantité max. <span aria-hidden="true">{{ sortIndicator('quantity_max') }}</span>
                                </button>

                            </th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        <tr v-if="lootsLoading">

                            <td colspan="6" role="status">Chargement des butins du monstre…</td>

                        </tr>

                        <tr v-else-if="lootsError">

                            <td colspan="6" role="alert">
                                Impossible de charger les butins du monstre.
                                <button type="button" class="reset-button" @click="loadLoots(route.params.id)">Réessayer</button>
                            </td>

                        </tr>

                        <tr v-else-if="loots.length === 0">

                            <td colspan="6">Aucun butin n’est associé à ce monstre pour le moment.</td>

                        </tr>

                        <tr v-else-if="filteredLoots.length === 0">

                            <td colspan="6">Aucun butin ne correspond à cette recherche.</td>

                        </tr>

                        <tr v-for="loot in filteredLoots" :key="loot.id">

                            <td>

                                <div class="scroll-table">
                                    {{ loot.monster_slug }}
                                </div>

                            </td>

                            <td>

                                <div class="scroll-table">
                                    {{ loot.name }}
                                </div>
                                
                            </td>

                            <td>{{ loot.drop_chance }} %</td>

                            <td>{{ loot.quantity_min }}</td>

                            <td>{{ loot.quantity_max }}</td>
                            
                            <td>

                                <div class="manage-container">

                                    <button
                                        type="button"
                                        class="manage-button manage-button-enabled"
                                        title="Retirer ce butin du monstre"
                                        :aria-label="`Retirer ${loot.name} du monstre`"
                                        @click="openDeleteModal(loot)"
                                    >
                                        ❌
                                    </button>

                                    <button
                                        type="button"
                                        class="manage-button manage-button-enabled"
                                        title="Modifier la chance de drop et les quantités"
                                        :aria-label="`Modifier les paramètres de ${loot.name}`"
                                        @click="openUpdateModal(loot)"
                                    >
                                        📝
                                    </button>

                                </div>

                            </td>

                        </tr>

                    </tbody>

                </table>

            </div>

        </div>

    </main>

    <DeleteMonsterLootModal
        :visible="showDeleteModal"
        :monsterId="route.params.id"
        :loot="selectedLoot"
        :isLastLoot="loots.length === 1"
        @deleted="refreshLoots"
        @close="showDeleteModal = false"
    />

    <UpdateMonsterLootModal
        :visible="showUpdateModal"
        :monsterId="route.params.id"
        :loot="selectedLoot"
        @updated="refreshLoots"
        @close="showUpdateModal = false"
    />

</template>

<style scoped>

    .add-association-container {
        width: 50%;
        display: flex;
        margin: 5px;
        padding: 8px;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
        background: #2f9effc2;
    }

    .text-add {
        margin: 4px 4px 10px;
        color: aliceblue;;
        font-size: 0.9rem;
        font-style: italic;
        font-weight: bold;
    }

    .button-add-association {
        display: inline-flex;
        margin: 5px;
        padding: 10px;
        align-items: center;
        gap: 8px;
        border: 0;
        border-radius: 10px;
        background: linear-gradient(90deg, rgb(12 51 200), rgb(67 173 9));
        color: white;
        text-decoration: none;
        cursor: pointer;
        transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
    }

    .button-add-association:hover {
        background: linear-gradient(90deg, rgb(67 173 9), rgb(12 51 200));
        box-shadow: 0 0 12px rgb(79 163 255 / 75%);
        transform: scale(1.04);
    }

    .button-add-association:focus-visible {
        outline: 3px solid #061a73;
        outline-offset: 3px;
    }

    .monster-loots-controls {
        display: flex;
        width: 100%;
        margin-bottom: 10px;
        padding: 10px;
        flex-direction: column;
        align-items: center;
        gap: 8px;
    }

    .field-label {
        color: aliceblue;
        font-style: italic;
        font-weight: bold;
    }

    .sort-button {
        margin: 5px 0px;
        padding: 5px;
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        text-shadow: inherit;
        cursor: pointer;
    }

    .sort-button span {
        display: inline-block;
        min-width: 1em;
        margin-left: 4px;
    }

    .sort-button:focus-visible {
        outline: 2px solid white;
        outline-offset: 2px;
    }

    .input-search {
        width: min(80%, 500px);
        padding: 8px;
        border: 1px solid #aaa;
        border-radius: 10px;
        background: linear-gradient(135deg, rgba(13, 129, 236, 0.92), rgba(45, 76, 145, 0.92));
        color: #f0f7ff;
        text-align: center;
    }

    .monster-loots-container {
        display: flex;
        width: 90%;
        max-height: 700px;
        max-width: 100%;
        margin: 5px;
        padding: 10px;
        flex: 1;
        flex-direction: column;
        align-items: stretch;
        overflow: auto;
        border: 2px solid white;
        border-radius: 10px;
        background-image: linear-gradient(rgba(20, 30, 60, 0), rgba(20, 30, 60, 0)), url('/images/bois-fond-2.jpg');
        background-repeat: no-repeat;
        background-position: center;
        background-size: cover;
    }

    .monster-loots-container::-webkit-scrollbar {
        width: 10px;
    }

    .monster-loots-container::-webkit-scrollbar-thumb {
        border: 2px solid #522921;
        border-radius: 4px;
        background: white;
    }

    .monster-loots-table {
        max-width: 100%;
        width: 100%;
        table-layout: auto;
        border-collapse: separate;
        border: 2px solid #4fa3ff;
        border-radius: 6px;
        background: linear-gradient(135deg, rgba(13, 129, 236, 0.92), rgba(45, 76, 145, 0.92));
        box-shadow: 0 0 8px rgba(79, 163, 255, 0.8), 0 0 20px rgba(79, 163, 255, 0.35), inset 0 0 15px rgba(255, 255, 255, 0.08);
        color: #f0f7ff;
        font-size: 1rem;
        letter-spacing: 1px;
    }

    .monster-loots-table th {
        border: 1px solid #4fa3ff;
        background: linear-gradient(to bottom, #163b70, #0b2850);
        box-shadow: inset 0 -2px 0 rgba(100, 190, 255, 0.3);
        color: #dff2ff;
        font-weight: 700;
        text-align: left;
        text-shadow: 0 0 5px rgba(120, 210, 255, 0.8);
    }

    .monster-loots-table thead th {
        padding: 5px;
        text-align: center;
    }

    .monster-loots-table td {
        max-width: 200px;
        padding: 20px 8px;
        border: 1px solid rgba(130, 200, 255, 0.35);
        background: rgba(8, 45, 90, 0.45);
        transition: background-color 0.2s ease, color 0.2s ease, text-shadow 0.2s ease;
        white-space: nowrap;
    }

    .monster-loots-table tbody tr:nth-child(even) td {
        background: rgba(20, 65, 115, 0.5);
    }

    .monster-loots-table tbody tr:hover td {
        border-color: rgba(130, 220, 255, 0.8);
        background: rgba(80, 170, 255, 0.25);
        color: white;
        text-shadow: 0 0 6px rgba(130, 220, 255, 0.9);
    }

    .manage-container {
        display: flex;
        justify-content: center;
        gap: 6px;
    }

    .manage-button {
        margin: 3px;
        padding: 6px;
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 8px;
        background-color: dodgerblue;
        color: white;
        font-size: 15px;
        opacity: 0.65;
        cursor: not-allowed;
    }

    .manage-button-enabled {
        opacity: 1;
        cursor: pointer;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .manage-button-enabled:hover, .manage-button-enabled:focus-visible {
        transform: scale(1.08);
        box-shadow: 0 0 10px rgb(255 255 255 / 55%);
    }

    .reset-button {
        margin-left: 8px;
        padding: 5px 10px;
        border: 1px solid #4fa3ff;
        border-radius: 6px;
        background: #163b70;
        color: #dff2ff;
        cursor: pointer;
    }

    .title-monster {
        border: solid 1px #ffd484;
        font-family: "Press Start 2P", cursive;
        text-shadow: rgb(0 0 0) 3px 3px 0px;
        text-align: center;
        display: block;
        margin: 10px;
    }

    .monster-container {
        display: flex;
        align-items: center;
        width: max-content;
        min-width: 100%;
        gap: 10px;
        flex-direction: column;
    }

    .monster-title-container {
        width: 100%;
        align-items: center;
        margin-bottom: 10px;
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

    @media (max-width: 640px) {
        
        .monster-loots-controls {
            width: 100%;
            box-sizing: border-box;
        }

        .monster-loots-container {
            max-width: 100%;
            width: auto;
            overflow: auto;
            display: block;
            align-items: center;
            width: max-content;
            margin: 0px auto;
            min-width: 100%;
            overflow-x: auto;
        }

        .monster-loots-table {
            min-width: 600px;
        }

    }

</style>
