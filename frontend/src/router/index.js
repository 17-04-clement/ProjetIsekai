import { createRouter, createWebHistory } from 'vue-router'

import { getToken, getTokenRole } from '@/composables/useAuth.js'

import About from '@/views/About.vue'
import Home from '@/views/Home.vue'
import Register from '@/views/Register.vue'
import Profile from '@/views/Profile.vue'
import Login from '@/views/Login.vue'
import UpdateProfile from '@/views/UpdateProfile.vue'
import UpdatePassword from '@/views/UpdatePassword.vue'
import Dashboard from '@/views/HomeDashboard.vue'
import UrlNotFound from '@/views/UrlNotFound.vue'
import HomeDashboardAdmin from '@/views/HomeDashboardAdmin.vue'
import UserList from '@/views/UserList.vue'
import UserDetails from '@/views/UserDetails.vue'
import DungeonList from '@/views/DungeonList.vue'
import DungeonDetailsAdmin from '@/views/DungeonDetailsAdmin.vue'
import DungeonDetailsUser from '@/views/DungeonDetailsUser.vue'
import AddDungeon from '@/views/AddDungeon.vue'
import UpdateDungeon from '@/views/UpdateDungeon.vue'
import ForgotPassword from '@/views/ForgotPassword.vue'
import ResetPassword from "../views/ResetPassword.vue";
import IsekaiGame from '@/views/IsekaiGame.vue'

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
        path: '/dashboard/game/dungeons/:id',
        name: 'user-dungeon-details',
        meta: { requiresAuth: true },
        component: DungeonDetailsUser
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
        path: '/:pathMatch(.*)*',
        name: 'url-not-found',
        component: UrlNotFound
    }
]

const router = createRouter({
    history: createWebHistory(), routes
})

router.beforeEach((to, from) => {

    const token = getToken();

    if (to.matched.some((record) => record.meta.requiresAuth) && !token) {
        return '/login';
    }

    if (to.matched.some((record) => record.meta.requiresAdmin)) {

        if (getTokenRole(token) !== 'admin') {
            return '/dashboard';
        }
    }

    return true;
});

export default router
