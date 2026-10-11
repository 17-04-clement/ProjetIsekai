<script setup>

    import { useCurrentUser } from '@/composables/useCurrentUser.js'

    import { formatKey } from '@/utils/helpers.js'

    const { user, loading } = useCurrentUser()

</script>

<template>

    <!-- Contenu principal de la page d'accueil de l'administration isekai -->
    <main>

        <div v-if="loading">Chargement...</div>

        <section v-else class="dashboard-container">

            <h3 class="dashboard-title">Bienvenue sur le tableau de bord administrateur Isekai ! {{ formatKey(user.lastname) }} {{ formatKey(user.firstname) }}</h3>

            <div class="dashboard-text-intro">

                <p class="text-intro">Vous êtes maintenant dans votre espace personnel d'administrateur de l'isekai.</p>

                <p class="text-intro">Ici vous pouvez gérer les aventuriers, surveiller leurs activités et accéder aux fonctionnalités d'administration.</p>
                
            </div>
            

            <div class="btn-container-actions">

                <div class="btn-router-container">
                    
                    <router-link class="button-go-users-list" to="users">Voir et gérer les aventuriers</router-link>
   
                </div>
                
            </div>

        </section>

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
        transition: all 0.3s ease;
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

    .dashboard-title {
        color: #ffd484;
        text-align: center;
        margin: 20px 10px 0px 10px;
        font-size: 20px;
    }

    .dashboard-container {
        width: 80%;
        margin: 10px;
        padding: 10px;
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

        .dashboard-title {
            font-size: 16px;
        }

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
