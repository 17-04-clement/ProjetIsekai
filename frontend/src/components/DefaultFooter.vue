<script setup>

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRouter } from 'vue-router';

    // Importation du composable utilisé pour la gestion de l'authentification.
    import { useAuth } from '@/composables/auth/useAuth.js';

    // Récupération du routeur pour gérer la navigation de retour.
    const router = useRouter();

    // Initialisation du composable pour récupérer la donnée nécessaires pour l'authentification.
    const { isAuthenticated } = useAuth();

    defineProps({
        showHomeButton: {
            type: Boolean,
            default: true,
        },
        showLoginButton: {
            type: Boolean,
            default: false,
        },
        showBackDashboardButton: {
            type: Boolean,
            default: false,
        },
        showBackDashboardAdminButton: {
            type: Boolean,
            default: false,
        },
        showBackProfileButton: {
            type: Boolean,
            default: false,
        },
        showNotFoundReturnButton: {
            type: Boolean,
            default: false,
        },
        showBackDashboardDungeonList: {
            type: Boolean,
            default: false,
        },
        showBackDashboardMonsterList: {
            type: Boolean,
            default: false,
        },
        showBackDashboardShopItemList: {
            type: Boolean,
            default: false,
        },
        showBackDashboardItemList: {
            type: Boolean,
            default: false,
        },
        backDashboardDungeonListQuery: {
            type: Object,
            default: () => ({}),
        },
        showBackDashboardMonsterListQuery: {
            type: Object,
            default: () => ({}),
        },
        showBackDashboardShopItemListQuery:{
            type: Object,
            default: () => ({}),
        },
        showBackDashboardItemListQuery: {
            type: Object,
            default: () => ({}),
        },
        showBackDashboardUserList: {
            type: Boolean,
            default: false,
        },
        backDashboardUserListQuery: {
            type: Object,
            default: () => ({}),
        },
        showBackManageDungeonMonsters: {
            type: Boolean,
            default: false,
        },
        backManageDungeonMonstersId: {
            type: [String, Number],
            default: null,
        },
        backManageDungeonMonstersQuery: {
            type: Object,
            default: () => ({}),
        },
        showBackManageMonsterLoots: {
            type: Boolean,
            default: false,
        },
        backManageMonsterLootsId: {
            type: [String, Number],
            default: null,
        },
        backManageMonsterLootsQuery: {
            type: Object,
            default: () => ({}),
        },
    });

    async function returnFromNotFound() {
        await router.push(isAuthenticated.value ? '/dashboard' : '/');
    }

</script>

<template>

    <!-- Pied de page par défaut avec les boutons de retour -->
    <footer>

        <div v-if="showHomeButton">

            <router-link
                to="/" class="btn-retour"
            >
                🏠 Retour à l'accueil
            </router-link>

        </div>

        <div v-if="showLoginButton">

            <router-link
                to="/login"
                class="btn-retour"
            >
                🔙 Retour à la page de connexion
            </router-link>

        </div>

        <div v-if="showBackDashboardButton">

            <router-link
                to="/dashboard"
                class="btn-retour"
            >
                🔙 Retour au tableau de bord
            </router-link>

        </div>

        <div v-if="showBackProfileButton">

            <router-link
                to="/dashboard/profile"
                class="btn-retour"
            >
                🔙 Retour au profil
            </router-link>

        </div>

        <div v-if="showNotFoundReturnButton">

            <button
                type="button"
                class="btn-retour"
                @click="returnFromNotFound"
            >
                {{ isAuthenticated ? '🔙 Retour au tableau de bord' : '🏠 Retour à l\'accueil' }}
            </button>

        </div>

        <div v-if="showBackDashboardAdminButton">

            <router-link
                to="/dashboard/admin/home"
                class="btn-retour"
            >
                🔙 Retour au tableau de bord admin
            </router-link>

        </div>

        <div v-if="showBackDashboardDungeonList">

            <router-link
                :to="{ path: '/dashboard/admin/dungeons', query: backDashboardDungeonListQuery }"
                class="btn-retour"
            >
                🔙 Retour à la liste des donjons
            </router-link>

        </div>

        <div v-if="showBackDashboardMonsterList">

            <router-link
                :to="{ path: '/dashboard/admin/monsters', query: showBackDashboardMonsterListQuery }"
                class="btn-retour"
            >
                🔙 Retour à la liste des monstres
            </router-link>

        </div>

        <div v-if="showBackDashboardShopItemList">

            <router-link
                :to="{ path: '/dashboard/admin/game-shop', query: showBackDashboardShopItemListQuery }"
                class="btn-retour"
            >
                🔙 Retour à la liste des objets du magasin
            </router-link>

        </div>

        <div v-if="showBackDashboardItemList">

            <router-link
                :to="{ path: '/dashboard/admin/items', query: showBackDashboardItemListQuery }"
                class="btn-retour"
            >
                🔙 Retour à la liste des objets
            </router-link>

        </div>

        <div v-if="showBackDashboardUserList">

            <router-link
                :to="{ path: '/dashboard/admin/users', query: backDashboardUserListQuery }"
                class="btn-retour"
            >
                🔙 Retour à la liste des utilisateurs
            </router-link>

        </div>

        <div v-if="showBackManageDungeonMonsters">

            <router-link
                :to="{ name: 'admin-manage-dungeon-monsters', params: { id: backManageDungeonMonstersId }, query: backManageDungeonMonstersQuery }"
                class="btn-retour"
            >
                🔙 Retour à la gestion des monstres du donjon
            </router-link>

        </div>

        <div v-if="showBackManageMonsterLoots">

            <router-link
                :to="{ name: 'admin-manage-monster-loots', params: { id: backManageMonsterLootsId }, query: backManageMonsterLootsQuery }"
                class="btn-retour"
            >
                🔙 Retour à la gestion des butins du monstre
            </router-link>

        </div>

        <slot />

        <p class="copyright">&copy; 2026 Portail Isekai, vers un autre monde - Tous droits réservés</p>

    </footer>

</template>

<style scoped>

    .btn-retour {
        margin: 15px 10px 30px 10px;
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 8px;
        background: rgb(0 0 0 / 45%);
        color: white;
        text-decoration: none;
    }

    .btn-retour:hover {
        background: rgb(255 255 255 / 18%);
    }

    .copyright {
        color:aliceblue;
        font-size: medium;
    }

    @media (max-width: 640px) {

        .btn-retour {
            font-size: small;
        }

        .copyright {
            font-size: small;
        }
    }

</style>
