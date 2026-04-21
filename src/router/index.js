import { createRouter, createWebHistory } from 'vue-router'

import About from '../views/About.vue'
import Accueil from '../views/Accueil.vue'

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
  }
]

const router = createRouter({
  history: createWebHistory(), routes
})

export default router