<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { watch } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useAdminUserDetails } from '@/composables/users/useAdminUserDetails.js';

    // Importation du/des fonction(s) utilitaire(s)
    import { formatDate, getLabel } from '@/utils/helpers.js';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const route = useRoute();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        user,
        loading,
        error,
        loadUser
    } = useAdminUserDetails();

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(
        () => route.params.id,
        (userId) => loadUser(userId),
        { immediate: true }
    );

</script>

<template>

    <!-- Contenu principal de la page du détails d'un utilisateurs -->
    <main class="user-details-page">

        <p v-if="loading" class="details-message" role="status">Chargement de la fiche aventurier…</p>

        <section v-else-if="error" class="details-message details-error" role="alert">

            <h2>Impossible de charger cet aventurier</h2>

            <p>{{ error }}</p>

            <button type="button" class="details-button" @click="loadUser(route.params.id)">Réessayer</button>

        </section>

        <article v-else-if="user" class="user-details-card">

            <div class="user-details-heading">

                <div>

                    <p class="user-eyebrow">Fiche d’aventurier</p>

                    <h2>{{ user.firstname }} {{ user.lastname }}</h2>

                </div>

                <div>

                    <p class="dungeon-state">Rôle :

                        <span class="role-badge" :class="user.role === 'admin' ? 'role-badge-admin' : 'role-badge-user'">
                            {{ user.role === 'admin' ? 'Administrateur' : 'Utilisateur' }}
                        </span>

                    </p>

                    <p class="user-id">Identifiant : <code>{{ user.id }}</code></p>

                </div>


            </div>

            <section class="user-details-section">

                <h3>Informations du compte</h3>

                <dl class="user-facts">

                    <div class="user-fact">

                        <dt>Adresse e-mail</dt>

                        <dd><a :href="`mailto:${user.email}`">{{ user.email }}</a></dd>

                    </div>

                    <div class="user-fact">
                        
                        <dt>Âge</dt>

                        <dd>{{ user.age }} ans</dd>

                    </div>

                    <div class="user-fact">

                        <dt>Genre</dt>

                        <dd>{{ getLabel('genre', user.gender) || 'Non renseigné' }}</dd>

                    </div>

                    <div class="user-fact">

                        <dt>Compte créé le</dt>

                        <dd>{{ formatDate(user.created_at) || 'Date indisponible' }}</dd>

                    </div>

                    <div class="user-fact">

                        <dt>Dernière modification</dt>

                        <dd>{{ formatDate(user.updated_at) || 'Aucune date disponible' }}</dd>

                    </div>

                </dl>

            </section>

            <section class="user-details-section">
                
                <h3>Personnage</h3>
                
                <dl class="user-facts">

                    <div class="user-fact">

                        <dt>Classe</dt>

                        <dd>{{ getLabel('classe', user.class) || 'Non renseignée' }}</dd>

                    </div>

                    <div class="user-fact">

                        <dt>Arme</dt>

                        <dd>{{ getLabel('arme', user.weapon, { classe: user.class }) || 'Non renseignée' }}</dd>

                    </div>

                    <div class="user-fact user-story">

                        <dt>Histoire</dt>

                        <dd>{{ user.story?.trim() || 'Aucune histoire renseignée.' }}</dd>

                    </div>

                </dl>

            </section>

        </article>

    </main>

</template>

<style scoped>

    .user-details-page {
        width: min(900px, 90%);
        margin: 20px auto;
    }

    .user-details-card, .details-message {
        display: flex;
        width: min(850px, 90%);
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

    .user-details-heading {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 18px;
    }

    .user-eyebrow {
        margin: 0 0 8px;
        color: #a8d8ff;
        font-size: 0.85rem;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
    }

    .user-details-heading h2 {
        margin: 0;
        color: #ffe7a3;
        font-size: xx-large;
        font-weight: 700;
    }

    .dungeon-state {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
    }

    .user-id {
        margin: 10px 0 0;
        color: #d4e5f5;
    }

    .user-id code {
        color: #fff;
    }

    .role-badge {
        margin: 5px;
        padding: 6px 12px;
        border-radius: 999px;
        font-size: 0.9rem;
        font-weight: 700;
    }

    .role-badge-admin {
        background: #fde68a;
        color: #713f12;
    }

    .role-badge-user {
        background: #bfdbfe;
        color: #1e3a8a;
    }

    .user-details-section {
        margin-top: 30px;
    }

    .user-details-section h3 {
        margin: 0 0 14px;
        color: #ffe7a3;
        font-size: 1.2rem;
    }

    .user-facts {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
        gap: 14px;
        margin: 0;
    }

    .user-fact {
        min-width: 0;
        padding: 16px;
        border: 1px solid rgb(255 255 255 / 20%);
        border-radius: 12px;
        background: rgb(0 0 0 / 20%);
    }

    .user-fact dt {
        color: #b9dfff;
        font-size: 0.9rem;
        font-weight: 700;
    }

    .user-fact dd {
        margin: 8px 0 0;
        color: #fff;
        overflow-wrap: anywhere;
        white-space: pre-wrap;
    }

    .user-fact a {
        color: #fff;
        text-underline-offset: 3px;
    }

    .user-story {
        grid-column: 1 / -1;
    }

    .details-message {
        text-align: center;
    }

    .details-button {
        padding: 10px 16px;
        border: 1px solid rgb(255 255 255 / 40%);
        border-radius: 9px;
        background: rgb(0 0 0 / 25%);
        color: #fff;
        font: inherit;
        cursor: pointer;
    }

    .details-button:hover {
        filter: brightness(1.15);
    }

    @media (max-width: 640px) {

        .user-details-heading {
            flex-direction: column;
        }

    }

</style>
