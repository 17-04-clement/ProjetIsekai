<script setup>

    import { useCurrentUser } from '@/composables/useCurrentUser.js'

    import { formatKey } from '@/utils/helpers.js'

    const { user, loading } = useCurrentUser()

</script>

<template>

    <!-- Contenu principal de la page d'accueil de l'administration isekai -->
    <main>

        <div v-if="loading">Chargement...</div>

        <section v-else class="dashboard-admin-container">

            <h3 class="dashboard-admin-title">Bienvenue sur le tableau de bord administrateur Isekai ! {{ formatKey(user.lastname) }} {{ formatKey(user.firstname) }}</h3>

            <div class="text-intro-container">

                <p class="text-intro">Vous êtes maintenant dans votre espace personnel d'administrateur de l'isekai.</p>

                <p class="text-intro">Ici vous pouvez gérer les aventuriers, surveiller leurs activités et accéder aux fonctionnalités d'administration.</p>
                
            </div>

            <div class="button-actions-container">

                <div class="button-router-container">
                    
                    <router-link class="button-go-users-list" to="users">Voir et gérer les aventuriers</router-link>

                    <router-link class="button-go-dungeons-list" to="dungeons">Voir et gérer les donjons</router-link>
   
                </div>
                
            </div>

        </section>

    </main>

</template>

<style scoped>

    .dashboard-admin-container {
        width: 80%;
        margin: 10px;
        padding: 10px;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        background: url(/images/bois-fond.jpg) no-repeat center center;
        background-size: cover;
        border: 10px solid #616468;
        border-radius: 20px;
        gap: 20px;
    }

    .dashboard-admin-title {
        color: #ffd484;
        text-align: center;
        margin: 10px;
        font-size: 20px;
    }

    .text-intro-container {
        margin: 10px;
        font-size: medium;
        text-align: center;
        color: #ffffff;
    }

    .text-intro {
        margin: 10px 0;
        color: #ffffff;
        text-align: center;
    }

    .button-actions-container {
        width: auto;
        margin: 10px;
        padding: 10px;
        flex: 1;
        display: flex;
        flex-direction: column;
        background: linear-gradient(to bottom, #4978c3, #19379b);
        border: 1px solid black;
        border-radius: 10px;
        gap: 10px;
        align-items: center;
    }

    .button-router-container {
        width: 80%;
        margin: 15px;
        padding: 15px;
        flex: 1;
        display: flex;
        flex-direction: column;
        border-radius: 10px;
        gap: 10px;
        background: rgb(0 0 0 / 80%);
        box-shadow: 0 12px 50px rgb(0 0 0 / 35%);
        align-items: center;
        justify-content: space-evenly;
    }

    .button-go-users-list {
        width: 50%;
        background: linear-gradient(90deg, #006eff, #007e11);
        color: white;
        padding: 15px;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        text-decoration: none;
        transition: all 0.3s ease;
        text-shadow: 0px 4px 5px #000;
    }

    .button-go-users-list:hover {
        background: linear-gradient(90deg, #007e11, #006eff);
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
    }

    .button-go-dungeons-list {
        width: 50%;
        background: linear-gradient(90deg, #9a4500, #c41d00);
        color: white;
        padding: 15px;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        text-decoration: none;
        transition: all 0.3s ease;
        text-shadow: 0px 4px 5px #000;
    }

    .button-go-dungeons-list:hover {
        background: linear-gradient(90deg, #c41d00, #9a4500);
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
    }

    @media (max-width: 640px) {

        .dashboard-admin-container {
            width: 100%;
            padding: 5px;
            margin: 5px;
        }

        .dashboard-admin-title {
            font-size: 16px;
        }

        .text-intro-container {
            margin: 5px;
        }

        .text-intro {
            font-size: small;
        }

        .button-router-container {
            margin: 5px;
            padding: 5px;
        }
        
        .button-go-users-list {
            width: 80%;
            font-size: small;
            padding: 10px;
            margin: 10px;
        }

        .button-go-dungeons-list {
            width: 80%;
            font-size: small;
            padding: 10px;
            margin: 10px;
        }

    }

</style>
