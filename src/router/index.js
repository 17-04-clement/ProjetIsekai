import { createRouter, createWebHistory } from 'vue-router'

import About from '../views/About.vue'
import Accueil from '../views/Accueil.vue'
import Inscription from '../views/Inscription.vue'
import Profile from '../views/Profile.vue'
import Connexion from '@/views/Connexion.vue'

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
    path: '/profile',
    name: 'profile',
    component: Profile
  },
  {
    path: '/connexion',
    name: 'connexion',
    component: Connexion
  }
]

const router = createRouter({
  history: createWebHistory(), routes
})

export default router