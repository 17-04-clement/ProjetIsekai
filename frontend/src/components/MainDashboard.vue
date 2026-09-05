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

function deconnexion(){
    localStorage.removeItem('token');
    router.push('/connexion');
}

</script>

<template>

    <main>

        <h3 class="dasboard-title">Bienvenue sur le tableau de bord Isekai !</h3>

        <div class="dashboard-container">

            <div class="dashboard-text-intro">

                <p class="text-intro">Bonjour Aventurier {{ formatKey(user.lastname) }} {{ formatKey(user.firstname) }}</p>

                <p class="text-intro">Vous êtes maintenant dans votre espace personnel de l'isekai.</p>

                <p class="text-intro">Vous pouvez consulter votre profil, mettre à jour vos informations ou vous déconnecter.</p>
                
            </div>
            

            <div class="btn-container-actions">

                <router-link class="button-go-profile" :to="{ path: '/dashboard/profile' }">Accéder à mon profil aventurier</router-link>

                <button class="btn-deconnexion" @click="deconnexion" >🚪 Déconnexion</button>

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

.button-go-profile {
    margin: 20px 10px 20px 10px;
    padding: 10px 20px;
    font-size: 20px;
    background: linear-gradient(90deg, #2de045, #0a72e9);
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.3s ease;
}

.button-go-profile:hover {
    background: linear-gradient(90deg, #0a72e9, #2de045);
    transform: scale(1.05);
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
}

.btn-container-actions {
    flex: 1;
    display: flex;
    gap: 20px;
    align-items: center;
    justify-content: space-between;
    flex-direction: column;
}

.btn-deconnexion {
    margin: 15px 10px 30px 10px;
    background: linear-gradient(90deg, #f73434, #7b3af5);
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 16px;
    font-weight: bold;
    transition: all 0.3s ease;
}

.btn-deconnexion:hover {
    background: linear-gradient(90deg, #7b3af5, #f73434);
    transform: scale(1.05);
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
}

</style>