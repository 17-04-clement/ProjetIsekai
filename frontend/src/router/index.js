import { createRouter, createWebHistory } from 'vue-router'

import About from '@/views/About.vue'
import Accueil from '@/views/Accueil.vue'
import Inscription from '@/views/Inscription.vue'
import Profile from '@/views/Profile.vue'
import Connexion from '@/views/Connexion.vue'
import UpdateProfile from '@/views/UpdateProfile.vue'
import Dashboard from '@/views/HomeDashboard.vue'
import UrlNotFound from '@/views/UrlNotFound.vue'
import HomeAdmin from '@/views/HomeAdmin.vue'

import MainProfile from '../components/MainProfile.vue'
import MainUpdateProfile from '../components/MainUpdateProfile.vue'
import MainUpdatePassword from '@/components/MainUpdatePassword.vue'

const routes = [
    {
        path: '/',
        name: 'accueil',
        component: Accueil
    },
    {
        path: '/about',
        name: 'about',
        component: About
    },
    {
        path: '/inscription',
        name: 'inscription',
        component: Inscription
    },
    {
        path: '/connexion',
        name: 'connexion',
        component: Connexion
    },
    {
        path: '/dashboard',
        name: 'dashboard',
        meta: { requiresAuth: true },
        component: Dashboard
    },
    {
        path: '/dashboard/profile',
        meta: { requiresAuth: true },
        children: [
            {
                path: '',
                component: Profile,
                children: [
                    {
                        path:'',
                        component: MainProfile,
                    }
                ]
            },
            {
                path: 'update_profile',
                component: UpdateProfile,
                children: [
                    {
                        path:'',
                        component: MainUpdateProfile,
                    }
                ]
            },
            {
                path: 'update_password',
                component: UpdateProfile,
                children: [
                    {
                        path:'',
                        component: MainUpdatePassword,
                    }
                ]
            }
        ]
    },
    {
        path: '/dashboard/admin/home',
        name: 'admin-home',
        meta: { requiresAuth: true },
        component: HomeAdmin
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

  const token = localStorage.getItem('token');

    if (to.matched.some((record) => record.meta.requiresAuth) && !token) {
        return '/connexion';
    }

    return true;
});

export default router