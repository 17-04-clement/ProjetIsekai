<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref, watch } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useDungeonMonsterListFilters } from '@/composables/dungeons/useDungeonMonsterListFilters.js';
    import { useAdminDungeonDetails } from '@/composables/dungeons/useAdminDungeonDetails.js';
    import { useAdminDungeonMonsters } from '@/composables/dungeons/useAdminDungeonMonsters.js';

    // Importation du/des composant(s) utilisé(s) dans le composant.
    import DeleteDungeonMonsterModal from '@/components/dungeons/DeleteDungeonMonsterModal.vue';
    import UpdateDungeonMonsterPositionModal from '@/components/dungeons/UpdateDungeonMonsterPositionModal.vue';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const route = useRoute();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        dungeon,
        loading:
        dungeonLoading,
        error: dungeonError,
        loadDungeon
    } = useAdminDungeonDetails();

    const {
        monsters,
        loading: monstersLoading,
        error: monstersError,
        loadMonsters
    } = useAdminDungeonMonsters();

    const {
        recherche,
        triPar,
        ordreTri,
        filteredMonsters,
        toggleSort,
        resetFilters,
        sortIndicator
    } = useDungeonMonsterListFilters(monsters);

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const showDeleteModal = ref(false);
    const showUpdatePositionModal = ref(false);
    const selectedMonster = ref(null);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function openDeleteModal(monster) {
        selectedMonster.value = monster;
        showDeleteModal.value = true;
    };

    function openUpdatePositionModal(monster) {
        selectedMonster.value = monster;
        showUpdatePositionModal.value = true;
    };

    async function handleMonsterDeleted() {
        await loadMonsters(route.params.id);
    };

    async function handleMonsterPositionUpdated() {
        await loadMonsters(route.params.id);
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(
        () => route.params.id,
        (dungeonId) => {
            loadDungeon(dungeonId);
            loadMonsters(dungeonId);
        },
        { immediate: true }
    );

</script>

<template>

    <!-- Contenu principal de la page de la liste des monstres du donjon -->
    <main>

        <div class="dungeon-monsters-container">

            <div class="dungeon-container">

                <div class="dungeon-title-container">

                    <p v-if="dungeonLoading">Chargement du donjon…</p>

                    <div v-else-if="dungeonError"> Impossible de charger les monstres du donjon.
                        <button type="button" class="reset-button" @click="loadDungeon(route.params.id)">Réessayer</button>
                    </div>

                    <h1 v-else class="title-dungeon">Donjon : {{ dungeon.name }}</h1>

                </div>

                <div class="add-association-container">

                    <p class="text-add">Associer un nouveau monstre à ce donjon :</p>

                    <router-link
                        :to="{ name: 'admin-add-dungeon-monster', params: { id: route.params.id }, query: route.query }"
                        class="button-add-association"
                        title="Ajouter un monstre à ce donjon"
                    >
                        Ajouter un monstre au donjon
                    </router-link>

                </div>

                <div class="dungeon-monsters-controls">

                    <label for="dungeon-monsters-search" class="field-label">Rechercher par nom ou position :</label>
                    <input v-model="recherche" class="input-search" type="search" id="dungeon-monsters-search" maxlength="75" autocomplete="off">
                    
                    <button type="button" class="reset-button" @click="resetFilters">Réinitialiser</button>

                </div>

                <table class="dungeon-monsters-table">

                    <thead>

                        <tr>

                            <th>Id du donjon</th>

                            <th :aria-sort="triPar === 'name' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">
                                <button type="button" class="sort-button" @click="toggleSort('name')">
                                    Monstre associé <span aria-hidden="true">{{ sortIndicator('name') }}</span>
                                </button>
                            </th>

                            <th :aria-sort="triPar === 'position' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">
                                <button type="button" class="sort-button" @click="toggleSort('position')">
                                    Position <span aria-hidden="true">{{ sortIndicator('position') }}</span>
                                </button>
                            </th>

                            <th>Disponibilité</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        <tr v-if="monstersLoading">
                            <td colspan="5" role="status">Chargement des monstres du donjon…</td>
                        </tr>

                        <tr v-else-if="monstersError">
                            <td colspan="5" role="alert">
                                Impossible de charger les monstres du donjon.
                                <button type="button" class="reset-button" @click="loadMonsters(route.params.id)">Réessayer</button>
                            </td>
                        </tr>

                        <tr v-else-if="monsters.length === 0">
                            <td colspan="5">Aucun monstre n’est associé à ce donjon pour le moment.</td>
                        </tr>

                        <tr v-else-if="filteredMonsters.length === 0">
                            <td colspan="5">Aucun monstre ne correspond à cette recherche.</td>
                        </tr>

                        <tr v-for="monster in filteredMonsters" :key="monster.position">

                            <td>{{ monster.dungeon_id }}</td>

                            <td>{{ monster.name }}</td>

                            <td>{{ monster.position }}</td>

                            <td>
                                <span
                                    class="availability-status"
                                    :class="Number(monster.is_available) === 1 ? 'availability-status-available' : 'availability-status-unavailable'"
                                >
                                    {{ Number(monster.is_available) === 1 ? 'Disponible' : 'Indisponible' }}
                                </span>
                            </td>

                            <td>

                                <div class="manage-container">
                                    
                                    <button
                                        type="button"
                                        class="manage-button manage-button-enabled"
                                        :title="`Retirer ${monster.name} de ce donjon`"
                                        :aria-label="`Retirer ${monster.name} de ce donjon`"
                                        @click="openDeleteModal(monster)"
                                    >
                                        ❌
                                    </button>

                                    <button
                                        type="button"
                                        class="manage-button manage-button-enabled"
                                        :title="`Modifier la position de ${monster.name}`"
                                        :aria-label="`Modifier la position de ${monster.name}`"
                                        @click="openUpdatePositionModal(monster)"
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

        <DeleteDungeonMonsterModal
            :visible="showDeleteModal"
            :dungeon-id="String(route.params.id)"
            :position="selectedMonster?.position"
            :monster-name="selectedMonster?.name || ''"
            @deleted="handleMonsterDeleted"
            @close="showDeleteModal = false"
        />

        <UpdateDungeonMonsterPositionModal
            :visible="showUpdatePositionModal"
            :dungeon-id="String(route.params.id)"
            :current-position="selectedMonster?.position"
            :max-position="monsters.length"
            :monster-name="selectedMonster?.name || ''"
            @updated="handleMonsterPositionUpdated"
            @close="showUpdatePositionModal = false"
        />

    </main>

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
        outline: 3px solid #163b70;
        outline-offset: 3px;
    }

    .dungeon-monsters-controls {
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

    .dungeon-monsters-container {
        display: flex;
        width: 90%;
        max-height: 700px;
        max-width: 100%;
        margin: 5px;
        padding: 20px;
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

    .dungeon-monsters-container::-webkit-scrollbar {
        width: 10px;
    }

    .dungeon-monsters-container::-webkit-scrollbar-thumb {
        border: 2px solid #522921;
        border-radius: 4px;
        background: white;
    }

    .dungeon-monsters-table {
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

    .dungeon-monsters-table th {
        border: 1px solid #4fa3ff;
        background: linear-gradient(to bottom, #163b70, #0b2850);
        box-shadow: inset 0 -2px 0 rgba(100, 190, 255, 0.3);
        color: #dff2ff;
        font-weight: 700;
        text-align: left;
        text-shadow: 0 0 5px rgba(120, 210, 255, 0.8);
    }

    .dungeon-monsters-table thead th {
        padding: 5px;
        text-align: center;
    }

    .dungeon-monsters-table td {
        max-width: 200px;
        padding: 20px 10px;
        border: 1px solid rgba(130, 200, 255, 0.35);
        background: rgba(8, 45, 90, 0.45);
        transition: background-color 0.2s ease, color 0.2s ease, text-shadow 0.2s ease;
        white-space: nowrap;
    }

    .dungeon-monsters-table tbody tr:nth-child(even) td {
        background: rgba(20, 65, 115, 0.5);
    }

    .dungeon-monsters-table tbody tr:hover td {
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

    .availability-status {
        display: inline-block;
        padding: 4px 8px;
        border: 1px solid currentColor;
        border-radius: 999px;
        font-size: 0.9rem;
        font-weight: 700;
    }

    .availability-status-available {
        background: rgb(25 135 84 / 30%);
        color: #b7f7b7;
    }

    .availability-status-unavailable {
        background: rgb(220 53 69 / 25%);
        color: #ffc2c7;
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

    .title-dungeon {
        border: solid 1px #ffd484;
        font-family: "Press Start 2P", cursive;
        text-shadow: rgb(0 0 0) 3px 3px 0px;
        text-align: center;
        display: block;
        margin: 10px;
    }

    .dungeon-container {
        display: flex;
        align-items: center;
        width: max-content;
        min-width: 100%;
        gap: 10px;
        flex-direction: column;
    }

    .dungeon-title-container {
        width: 100%;
        align-items: center;
        margin-bottom: 10px;
    }

    @media (max-width: 640px) {
        
        .dungeon-monsters-controls {
            width: 100%;
            box-sizing: border-box;
        }

        .dungeon-monsters-container {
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

        .dungeon-monsters-table {
            min-width: 600px;
        }

    }

</style>
