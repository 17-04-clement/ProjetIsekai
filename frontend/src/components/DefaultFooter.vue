<script setup>

import { ref } from 'vue';
import { useRouter } from 'vue-router';
import api from '@/services/api';

const router = useRouter();
const isAuthenticated = ref(Boolean(localStorage.getItem('token')));

defineProps({
    showHomeButton: {
        type: Boolean,
        default: true,
    },
    showBackDashboardButton: {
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
});

async function returnFromNotFound() {
    const token = localStorage.getItem('token');

    if (!token) {
        isAuthenticated.value = false;
        router.push('/');
        return;
    }

    try {
        const response = await api.get('/me');
        const user = response.data.user;
        router.push(user.role === 'admin' ? '/dashboard/admin/home' : '/dashboard');
    } catch (err) {
        localStorage.removeItem('token');
        isAuthenticated.value = false;
        router.push('/');
    }
}

</script>

<template>

    <!-- Pied de page par défaut -->
    <footer>

        <!-- Bouton retour, visible uniquement quand showHomeButton est vrai -->
        <div v-if="showHomeButton">
            <router-link to="/" class="btn-retour">🏠 Retour à l'accueil</router-link>
        </div>

        <div v-if="showBackDashboardButton">
            <router-link to="/dashboard" class="btn-retour">🔙 Retour au tableau de bord</router-link>
        </div>

        <div v-if="showBackProfileButton">
            <router-link to="/dashboard/profile" class="btn-retour">🔙 Retour au profil</router-link>
        </div>

        <div v-if="showNotFoundReturnButton">
            <button type="button" class="btn-retour" @click="returnFromNotFound">
                {{ isAuthenticated ? '🔙 Retour au tableau de bord' : '🏠 Retour à l\'accueil' }}
            </button>
        </div>

        <slot />

        <p>&copy; 2025 Isekai Portal - Tous droits réservés - Auteur Magniez Clément</p>

    </footer>

</template>

<style scoped>

.btn-retour{
    margin: 15px 10px 30px 10px;
    background-color: #005dff;
}

</style>