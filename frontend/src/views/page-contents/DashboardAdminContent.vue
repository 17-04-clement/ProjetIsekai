<script setup>

    import { useCurrentUser } from '@/composables/useCurrentUser.js'

    import { formatKey } from '@/utils/helpers.js'

    const { user, loading } = useCurrentUser()

</script>

<template>

    <!-- Contenu principal de la page d'accueil de l'administration isekai -->
    <main>

        <h3 class="dasboard-title">Bienvenue sur le tableau de bord administrateur Isekai !</h3>

        <div v-if="loading">Chargement...</div>

        <div v-else class="dashboard-container">

            <div class="dashboard-text-intro">

                <h1 class="text-intro">Bonjour Administrateur {{ formatKey(user.lastname) }} {{ formatKey(user.firstname) }}</h1>

                <p class="text-intro">Vous êtes maintenant dans votre espace personnel d'administrateur de l'isekai.</p>

                <p class="text-intro">Ici vous pouvez gérer les aventuriers, surveiller leurs activités et accéder aux fonctionnalités d'administration.</p>
                
            </div>
            

            <div class="btn-container-actions">

                <div class="btn-router-container">
                    
                    <router-link class="button-go-users-list" to="users">Voir et gérer les aventuriers</router-link>
   
                </div>
                
            </div>

        </div>

    </main>

</template>

<style scoped>

    .button-go-users-list {
        background: linear-gradient(90deg, #046cf5, #2de045);
        color: white;
        padding: 10px 20px;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        text-decoration: none;
    }

    .button-go-users-list:hover {
        background: linear-gradient(90deg, #2de045, #046cf5);
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
    }

    .btn-router-container {
        margin: 15px;
        padding: 10px;
        display: flex;
        gap: 10px;
        justify-content: center;
    }

    .dashboard-text-intro {
        margin: 20px;
        font-size: 20px;
        text-align: center;
        color: #ffffff;
    }

    .text-intro {
        margin: 10px 0;
        font-size: 18px;
        color: #ffffff;
        text-align: center;
    }

    .dasboard-title {
        color: #663399;
        text-align: center;
        margin: 20px 10px 0px 10px;
        font-size: 25px;
    }

    .dashboard-container {
        margin: 20px;
        padding: 20px;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        background: url(/images/bois-fond.jpg) no-repeat center center;
        background-size: cover;
        border: 10px solid #616468;
        border-radius: 20px;
        gap: 20px;
    }

    .btn-container-actions {
        margin: 10px;
        padding: 10px;
        display: flex;
        flex-direction: column;
        background: linear-gradient(to bottom, #acb8ff, #5f84ff);
        border: 1px solid black;
        border-radius: 10px;
        gap: 10px;
    }

    @media (max-width: 640px) {

        .dashboard-container {
            padding: 5px;
            margin: 5px;
        }

        .dashboard-text-intro {
            margin: 5px;
        }

        .text-intro {
            font-size: small;
        }

        .btn-router-container {
            margin: 5px;
            padding: 5px;
            gap: 0px;
        }
        
        .button-go-users-list {
            font-size: small;
            padding: 10px;
        }
    }

</style>
