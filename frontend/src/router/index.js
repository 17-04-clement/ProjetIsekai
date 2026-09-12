import { createRouter, createWebHistory } from 'vue-router'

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
        path: '/dashboard',
        name: 'dashboard',
        meta: { requiresAuth: true },
        component: Dashboard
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
        path: '/:pathMatch(.*)*',
        name: 'url-not-found',
        component: UrlNotFound
    }
]

const router = createRouter({
    history: createWebHistory(), routes
})

function getTokenPayload(token) {

    try {

        const payload = token.split('.')[1];

        return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));

    } catch {
        return null;
    }
}

router.beforeEach((to, from) => {

    const token = localStorage.getItem('token');

    if (to.matched.some((record) => record.meta.requiresAuth) && !token) {
        return '/login';
    }

    if (to.matched.some((record) => record.meta.requiresAdmin)) {

        const user = getTokenPayload(token);

        if (user?.role !== 'admin') {
            return '/dashboard';
        }
    }

    return true;
});

export default router
