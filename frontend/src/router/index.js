// Importation des fonctionnalités nécessaires de Vue Router
import { createRouter, createWebHistory } from 'vue-router';

// Importation des composables utilisés pour la gestion de l'authentification et des rôles utilisateur
import { getToken, getTokenRole } from '@/composables/auth/useAuth.js';

// dossiers views/
import About from '@/views/About.vue';
import Home from '@/views/Home.vue';
import UrlNotFound from '@/views/UrlNotFound.vue';

// dossiers views/views-auth/
import Login from '@/views/views-auth/Login.vue';
import Register from '@/views/views-auth/Register.vue';

// dossiers views/views-dashboard/
import Dashboard from '@/views/views-dashboard/HomeDashboard.vue';
import HomeDashboardAdmin from '@/views/views-dashboard/HomeDashboardAdmin.vue';

// dossiers views/views-dungeons/
import AddDungeon from '@/views/views-dungeons/AddDungeon.vue';
import AddDungeonMonster from '@/views/views-dungeons/AddDungeonMonster.vue';
import DungeonDetailsAdmin from '@/views/views-dungeons/DungeonDetailsAdmin.vue';
import DungeonList from '@/views/views-dungeons/DungeonList.vue';
import ManageDungeonMonsters from '@/views/views-dungeons/ManageDungeonMonsters.vue';
import UpdateDungeon from '@/views/views-dungeons/UpdateDungeon.vue';

// dossiers views/views-game/
import Bestiary from '@/views/views-game/Bestiary.vue';
import DungeonDetailsUser from '@/views/views-game/DungeonDetailsUser.vue';
import IsekaiGame from '@/views/views-game/IsekaiGame.vue';
import MonsterDetailsUser from '@/views/views-game/MonsterDetailsUser.vue';
import DungeonUserGame from '@/views/views-game/DungeonUserGame.vue';
import UserInventory from '@/views/views-game/UserInventory.vue';
import GameShop from '@/views/views-game/GameShop.vue';
import GameShopList from '@/views/views-game/GameShopList.vue';
import GameShopItemDetailsAdmin from '@/views/views-game/GameShopItemDetailsAdmin.vue';
import GameShopAddItem from '@/views/views-game/GameShopAddItem.vue';

// dossiers views/views-items/
import AddItem from '@/views/views-items/AddItem.vue';
import ItemDetailsAdmin from '@/views/views-items/ItemDetailsAdmin.vue';
import ItemList from '@/views/views-items/ItemList.vue';
import UpdateItem from '@/views/views-items/UpdateItem.vue';

// dossiers views/views-monsters/
import AddMonster from '@/views/views-monsters/AddMonster.vue';
import AddMonsterLoot from '@/views/views-monsters/AddMonsterLoot.vue';
import ManageMonsterLoots from '@/views/views-monsters/ManageMonsterLoots.vue';
import MonsterDetailsAdmin from '@/views/views-monsters/MonsterDetailsAdmin.vue';
import MonsterList from '@/views/views-monsters/MonsterList.vue';
import UpdateMonster from '@/views/views-monsters/UpdateMonster.vue';

// dossiers views/views-passwords/
import ForgotPassword from '@/views/views-passwords/ForgotPassword.vue';
import ResetPassword from "@/views/views-passwords/ResetPassword.vue";
import UpdatePassword from '@/views/views-passwords/UpdatePassword.vue';

// dossiers views/views-profile/
import Profile from '@/views/views-profile/Profile.vue';
import UpdateProfile from '@/views/views-profile/UpdateProfile.vue';

// dossiers views/views-users/
import UserList from '@/views/views-users/UserList.vue';
import UserDetails from '@/views/views-users/UserDetails.vue';

// Les différentes routes du frontend
const routes = [
    {
        path: '/',
        name: 'home',
        component: Home
    },
    {
        path: '/about',
        name: 'about',
        component: About
    },
    {
        path: '/register',
        name: 'Register',
        component: Register
    },
    {
        path: '/login',
        name: 'login',
        component: Login
    },
    {
        path: '/forgot-password',
        name: 'forgot-password',
        component: ForgotPassword
    },
    {
        path: '/reset-password/:token',
        name: 'reset-password',
        component: ResetPassword
    },
    {
        path: '/dashboard',
        name: 'dashboard',
        meta: { requiresAuth: true },
        component: Dashboard
    },
    {
        path: '/dashboard/game',
        name: 'isekai-game',
        meta: { requiresAuth: true },
        component: IsekaiGame
    },
    {
        path: '/dashboard/game/bestiary',
        name: 'user-bestiary',
        meta: { requiresAuth: true },
        component: Bestiary
    },
    {
        path: '/dashboard/game/inventory',
        name: 'user-inventory',
        meta: { requiresAuth: true },
        component: UserInventory
    },
    {
        path: '/dashboard/game/shop',
        name: 'game-shop',
        meta: { requiresAuth: true },
        component: GameShop
    },
    {
        path: '/dashboard/game/bestiary/:id',
        name: 'user-monster-details',
        meta: { requiresAuth: true },
        component: MonsterDetailsUser
    },
    {
        path: '/dashboard/profile',
        name: 'profile',
        meta: { requiresAuth: true },
        component: Profile
    },
    {
        path: '/dashboard/profile/update_profile',
        name: 'profile-update',
        meta: { requiresAuth: true },
        component: UpdateProfile
    },
    {
        path: '/dashboard/profile/update_password',
        name: 'password-update',
        meta: { requiresAuth: true },
        component: UpdatePassword
    },
    {
        path: '/dashboard/admin/home',
        name: 'admin-home',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: HomeDashboardAdmin
    },
    {
        path: '/dashboard/admin/users',
        name: 'admin-users',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: UserList
    },
    {
        path: '/dashboard/admin/users/:id',
        name: 'admin-user-details',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: UserDetails
    },
    {
        path: '/dashboard/admin/dungeons',
        name: 'admin-dungeons',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: DungeonList
    },
    {
        path: '/dashboard/admin/game-shop',
        name: 'manage-game-shop',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: GameShopList
    },
    {
        path: '/dashboard/game/dungeons/:id',
        name: 'user-dungeon-details',
        meta: { requiresAuth: true },
        component: DungeonDetailsUser
    },
    {
        path: '/dashboard/game/dungeons/:id/play',
        name: 'user-dungeon-play-game',
        meta: { requiresAuth: true },
        component: DungeonUserGame
    },
    {
        path: '/dashboard/admin/dungeons/:id',
        name: 'admin-dungeon-details',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: DungeonDetailsAdmin
    },
    {
        path: '/dashboard/admin/add_dungeon',
        name: 'admin-add_dungeon',
        meta: { requiresAuth: true, requiresAdmin: true},
        component : AddDungeon
    },
    {
        path: '/dashboard/admin/update/:id',
        name: 'admin-update_dungeon',
        meta: { requiresAuth: true, requiresAdmin: true},
        component : UpdateDungeon
    },
    {
        path: '/dashboard/admin/monsters',
        name: 'admin-monsters',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: MonsterList
    },
    {
        path: '/dashboard/admin/monsters/:id',
        name: 'admin-monster-details',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: MonsterDetailsAdmin
    },
    {
        path: '/dashboard/admin/add_monster',
        name: 'admin-add_monster',
        meta: { requiresAuth: true, requiresAdmin: true},
        component : AddMonster
    },
    {
        path: '/dashboard/admin/update_monster/:id',
        name: 'admin-update_monster',
        meta: { requiresAuth: true, requiresAdmin: true},
        component : UpdateMonster
    },
    {
        path: '/dashboard/admin/items',
        name: 'admin-items',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: ItemList
    },
    {
        path: '/dashboard/admin/game-shop/:item_id',
        name: 'admin-shop-item-details',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: GameShopItemDetailsAdmin
    },
    {
        path: '/dashboard/admin/items/:id',
        name: 'admin-item-details',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: ItemDetailsAdmin
    },
    {
        path: '/dashboard/admin/game-shop/add_item',
        name: 'admin-add-shop-item',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: GameShopAddItem
    },
    {
        path: '/dashboard/admin/add_item',
        name: 'admin-add_item',
        meta: { requiresAuth: true, requiresAdmin: true},
        component : AddItem
    },
    {
        path: '/dashboard/admin/update_item/:id',
        name: 'admin-update_item',
        meta: { requiresAuth: true, requiresAdmin: true},
        component : UpdateItem
    },
    {
        path: '/dashboard/admin/item',
        name: 'admin-item',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: ItemList
    },
    {
        path: '/dashboard/admin/dungeons/:id/manage',
        name: 'admin-manage-dungeon-monsters',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: ManageDungeonMonsters
    },
    {
        path: '/dashboard/admin/dungeons/:id/add-monster',
        name: 'admin-add-dungeon-monster',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: AddDungeonMonster
    },
    {
        path: '/dashboard/admin/monsters/:id/manage',
        name: 'admin-manage-monster-loots',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: ManageMonsterLoots
    },
    {
        path: '/dashboard/admin/monsters/:id/add-loot',
        name: 'admin-add-monster-loot',
        meta: { requiresAuth: true, requiresAdmin: true },
        component: AddMonsterLoot
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'url-not-found',
        component: UrlNotFound
    }
]

// Initialisation et configuration du routeur
const router = createRouter({
    history: createWebHistory(), routes
})

// Définition d'un garde de navigation pour contrôler l'accès aux routes
router.beforeEach((to) => {

    const token = getToken();

    if (to.matched.some((record) => record.meta.requiresAuth) && !token) {
        return { name: 'login', replace: true };
    }

    if (to.matched.some((record) => record.meta.requiresAdmin)) {

        if (!token || getTokenRole(token) !== 'admin') {
            return { name: 'dashboard', replace: true };
        }
    }

    return true;
});

// Exportation du routeur configuré
export default router;
