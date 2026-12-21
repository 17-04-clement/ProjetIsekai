<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute, useRouter } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useAdminAllUsers } from '@/composables/users/useAdminAllUsers.js';
    import { useUserListFilters } from '@/composables/users/useUserListFilters.js';
    import { useAdminTableScroll } from '@/composables/admin/useAdminTableScroll.js';

    // Importation du/des fonction(s) utilitaire(s)
    import { formatDate, getLabel } from '@/utils/helpers.js';

    // Importation du/des composant(s) utilisé(s) dans le composant.
    import DeleteUserModal from '@/components/users/DeleteUserModal.vue';
    import UpdateUserRoleModal from '@/components/users/UpdateUserRoleModal.vue';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const route = useRoute();
    const router = useRouter();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        users,
        loading,
        error,
        loadUsers
    } = useAdminAllUsers();

    const {
        recherche,
        filtreGenre,
        filtreRole,
        triPar,
        ordreTri,
        filteredUsers,
        toggleSort,
        resetFilters,
        sortIndicator
    } = useUserListFilters(users, route, router);

    const collectionContainer = ref(null);
    useAdminTableScroll(collectionContainer, loading, ['admin-user-details']);

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const showDeleteModal = ref(false);
    const showRoleModal = ref(false);
    const userSelected = ref(null);
    const userSelectedLastName = ref(null);
    const userSelectedFirstName = ref(null);
    const userCurrentRole = ref(null);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function openUserDetails(event, userId) {
        if (event.target?.closest('a, button')) {
            return;
        }

        router.push({
            name: 'admin-user-details',
            params: { id: userId },
            query: route.query
        });
    };

    function openDeleteModal(userId, userFirstName, userLastName) {
        showDeleteModal.value = true;
        userSelected.value = userId;
        userSelectedFirstName.value = userFirstName;
        userSelectedLastName.value = userLastName;
    };

    function openRoleModal(userId, role, userFirstName, userLastName) {
        showRoleModal.value = true;
        userSelected.value = userId;
        userCurrentRole.value = role;
        userSelectedFirstName.value = userFirstName;
        userSelectedLastName.value = userLastName;
    };

    async function handleUserDeleted() {
        await loadUsers();
    };

    async function handleUserRoleUpdated() {
        showRoleModal.value = false;
        await loadUsers();
    };

</script>

<template>

    <!-- Contenu principal de la page de la liste des utilisateurs -->
    <main>

        <div class="user-list-controls">

            <div class="search-users">

                <label for="Recherche" class="field-label">Rechercher un utilisateur par son nom, prénom ou adresse e-mail : </label>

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

            <div class="filters-users">

                <label for="filtre-genre" class="field-label">Filtrer par genre : </label>

                <select
                    v-model="filtreGenre"
                    class="input-select"
                    id="filtre-genre"
                >

                    <option value="">Tous les genres</option>

                    <option value="masculin">Masculin</option>

                    <option value="feminin">Féminin</option>

                    <option value="nonbinaire">Non-binaire</option>

                </select>

                <label for="filtre-role" class="field-label">Filtrer par rôle : </label>

                <select
                    v-model="filtreRole"
                    class="input-select"
                    id="filtre-role"
                >

                    <option value="">Tous les rôles</option>

                    <option value="user">Utilisateur</option>

                    <option value="admin">Administrateur</option>

                </select>

            </div>

            <div class="reset-filters">

                <button type="button" class="reset-button" @click="resetFilters">Réinitialiser</button>

            </div>

        </div>

        <div ref="collectionContainer" class="users-collection-container">

            <table class="users-table">

                <thead>

                    <tr>

                        <th :aria-sort="triPar === 'lastname' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                            <button type="button" class="sort-button" @click="toggleSort('lastname')">
                                Nom <span aria-hidden="true">{{sortIndicator('lastname')}}</span>
                            </button>

                        </th>

                        <th :aria-sort="triPar === 'firstname' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                            <button type="button" class="sort-button" @click="toggleSort('firstname')">
                                Prénom <span aria-hidden="true">{{sortIndicator('firstname')}}</span>
                            </button>

                        </th>

                        <th>Genre</th>

                        <th :aria-sort="triPar === 'email' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                            <button type="button" class="sort-button" @click="toggleSort('email')">
                                Adresse magique <span aria-hidden="true">{{sortIndicator('email')}}</span>
                            </button>

                        </th>

                        <th>Rôle</th>

                        <th :aria-sort="triPar === 'created_at' ? (ordreTri === 'asc' ? 'ascending' : 'descending') : 'none'">

                            <button type="button" class="sort-button" @click="toggleSort('created_at')">
                                Compte créé le <span aria-hidden="true">{{sortIndicator('created_at')}}</span>
                            </button>

                        </th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    <tr v-if="loading">

                        <td colspan="7">Chargement des utilisateurs…</td>

                    </tr>

                    <tr v-else-if="error">

                        <td colspan="7" role="alert">
                            Impossible de charger les utilisateurs.
                            <button type="button" class="reset-button" @click="loadUsers">Réessayer</button>
                        </td>

                    </tr>

                    <tr v-for="value in filteredUsers" :key="value.id" class="user-row" @click="openUserDetails($event, value.id)">

                        <td>

                            <div class="scroll-table">
                                {{ value.lastname }}
                            </div>

                        </td>

                        <td>

                            <div class="scroll-table">
                                {{value.firstname}}
                            </div>

                       </td>

                        <td>{{getLabel('genre', value.gender)}}</td>

                        <td>

                            <div class="scroll-table">
                                {{value.email}}
                            </div>

                        </td>

                        <td>{{value.role}}</td>

                        <td>{{formatDate(value.created_at)}}</td>

                        <td>

                            <div class="manage-container">

                                <button
                                    title="Supprimer un utilisateur"
                                    class="manage-button"
                                    @click="openDeleteModal(value.id, value.firstname, value.lastname)"
                                >
                                    ❌
                                </button>
                                
                                <button
                                    title="Modifier le rôle"
                                    class="manage-button"
                                    @click="openRoleModal(value.id, value.role, value.firstname, value.lastname)"
                                >

                                    <span v-if="value.role == 'admin'">🔓</span>

                                    <span v-else>🔒</span>

                                </button> 

                            </div>

                        </td>

                    </tr>

                    <tr v-if="!loading && !error && filteredUsers.length === 0">

                        <td colspan="7">Aucun utilisateur ne correspond à ces critères.</td>

                    </tr>

                </tbody>

            </table>

        </div>

    </main>

    <DeleteUserModal
        :visible="showDeleteModal"
        :userId="userSelected"
        :userFirstName="userSelectedFirstName"
        :userLastName="userSelectedLastName"
        @deleted="handleUserDeleted"
        @close="showDeleteModal = false"
    />

    <UpdateUserRoleModal
        :visible="showRoleModal"
        :userId="userSelected"
        :userFirstName="userSelectedFirstName"
        :userLastName="userSelectedLastName"
        :userCurrentRole="userCurrentRole"
        @close="handleUserRoleUpdated"
    />

</template>

<style scoped>

    .user-list-controls {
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

    .search-users {
        display: flex;
        flex-direction: column;
        flex-wrap: wrap;
        justify-content: flex-start;
        align-content: center;
        align-items: center;
        width: 100%;
    }

    .filters-users {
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

    .field-label {
        font-style: italic;
        font-weight: bold;
        color: #061a73;
    }

    .users-collection-container {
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

    .users-collection-container::-webkit-scrollbar {
        width: 10px;
    }

    .users-collection-container::-webkit-scrollbar-thumb {
        background: white;
        border: 2px solid #522921;
        border-radius: 4px;
    }

    .users-table {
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

    .users-table th {
        background: linear-gradient(to bottom, #163b70, #0b2850);
        color: #dff2ff;
        border: 1px solid #4fa3ff;
        font-weight: 700;
        text-align: left;
        text-shadow: 0 0 5px rgba(120, 210, 255, 0.8);
        box-shadow: inset 0 -2px 0 rgba(100, 190, 255, 0.3);
    }

    .users-table thead th {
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

    .users-table td {
        max-width: 150px;
        padding: 20px 5px;
        color: #f0f7ff;
        border: 1px solid rgba(130, 200, 255, 0.35);
        background: rgba(8, 45, 90, 0.45);
        transition: background-color 0.2s ease, color 0.2s ease, text-shadow 0.2s ease;
    }

    .users-table tbody tr:nth-child(even) td {
        background: rgba(20, 65, 115, 0.5);
    }

    .users-table tbody tr:hover td {
        background: rgba(80, 170, 255, 0.25);
        color: white;
        text-shadow: 0 0 6px rgba(130, 220, 255, 0.9);
        border-color: rgba(130, 220, 255, 0.8);
    }

    .users-table tbody tr {
        transition: transform 0.15s ease, filter 0.15s ease;
    }

    .users-table tbody tr.user-row {
        cursor: pointer;
    }

    .users-table tbody tr:hover {
        transform: scale(1.002);
        filter: drop-shadow(0 0 4px rgba(80, 180, 255, 0.5));
    }

    .user-details-link {
        color: inherit;
        font-weight: 700;
        text-decoration-color: rgb(255 231 163 / 65%);
        text-underline-offset: 3px;
    }

    .user-details-link:hover, .user-details-link:focus-visible {
        color: #ffe7a3;
        text-decoration-thickness: 2px;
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

        .input-search {
            width: 80%;
        }

        .filters-users {
            flex-direction: column;
        }

        .users-collection-container {
            max-width: 100%;
            width: auto;
            overflow: scroll;
        }

        .users-table th, tr {
            font-size: small;
        }

        .users-table {
            min-width: 600px;
        }

    }

</style>
