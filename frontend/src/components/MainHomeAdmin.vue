<script setup>

import { useRouter } from 'vue-router';
import { onMounted, ref } from 'vue';

import api from '@/services/api';

import { formatKey } from '@/utils/helpers.js';

const router = useRouter();
const user = ref({
    firstname: '',
    lastname: ''
});

onMounted(async () => {
    try {
        const response = await api.get('/me');
        user.value = response.data.user;
    } catch (err) {
        localStorage.removeItem('token');
        router.push('/connexion');
    }
});

</script>

<template>

    <!-- Contenu principal de la page d'accueil de l'administration isekai -->
    <main>

        <h3 class="dasboard-title">Bienvenue sur le tableau de bord Isekai !</h3>

        <div class="dashboard-container">

            <div class="dashboard-text-intro">

                <p class="text-intro">Bonjour Administrateur {{ formatKey(user.lastname) }} {{ formatKey(user.firstname) }}</p>

                <p class="text-intro">Vous êtes maintenant dans votre espace personnel d'administrateur de l'isekai.</p>

                <p class="text-intro">Ici vous pouvez gérer les utilisateurs, surveiller les activités et accéder aux fonctionnalités d'administration.</p>
                
            </div>
            

            <div class="btn-container-actions">

                En développement : fonctionnalités d'administration à venir...

            </div>

        </div>

    </main>

</template>

<style scoped>

    .dashboard-text-intro {
        margin: 20px;
        font-size: 20px;
        text-align: center;
        color: #ffffff;
    }

    .text-intro {
        margin: 10px 0;
        font-size: 18px;
        text-align: center;
        color: #ffffff;
    }

    .dasboard-title {
        margin: 30px 20px 0px 20px;
        font-size: 25px;
    }

    .dashboard-container {
        margin: 20px;
        padding: 20px;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        background: url(/images/bois-fond.jpg) no-repeat center center;
        background-size: cover;
        border: 10px solid #616468;
        border-radius: 20px;
    }

    .dashboard-text-intro {
        text-align: center;
    }

    .btn-container-actions {
        display: flex;
        gap: 10px;
    }

</style>