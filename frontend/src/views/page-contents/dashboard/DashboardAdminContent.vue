<script setup>

    // Importation du/des composable(s) pour le composant.
    import { useUserCurrent } from '@/composables/profile/useUserCurrent.js';

    // Importation du/des fonction(s) utilitaire(s)
    import { formatKey } from '@/utils/helpers.js';

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        user,
        loading
    } = useUserCurrent();

</script>

<template>

    <!-- Contenu principal de la page d'accueil de l'administration isekai -->
    <main>

        <div class="dashboard-admin-content-container">

            <div v-if="loading">Chargement...</div>

            <section v-else class="dashboard-admin-container">

                <h3 class="dashboard-admin-title">Bienvenue sur le tableau de bord administrateur Isekai ! {{ formatKey(user.lastname) }} {{ formatKey(user.firstname) }}</h3>

                <div class="text-intro-container">

                    <p class="text-intro">Vous êtes maintenant dans votre espace personnel d'administrateur de l'isekai.</p>

                    <p class="text-intro">Ici vous pouvez voir et gérer les aventuriers (rôles, supression de compte), de gérer les donjons, les monstres et les objets de l'isekai et les objets en vente dans le magasin du jeu !</p>

                </div>

                <div class="button-actions-container">

                    <div class="button-router-container">

                        <router-link class="button-go-users-list" to="users">Voir et gérer les aventuriers</router-link>

                        <router-link class="button-go-dungeons-list" to="dungeons">Voir et gérer les donjons</router-link>

                        <router-link class="button-go-monsters-list" to="monsters">Voir et gérer les monstres</router-link>

                        <router-link class="button-go-items-list" to="items">Voir et gérer les objets de l'isekai</router-link>

                        <router-link class="button-go-game-shop-list" to="game-shop">Voir et gérer les objets du magasin de l'isekai</router-link>

                    </div>

                </div>

            </section>

        </div>

    </main>

</template>

<style scoped>

    .dashboard-admin-content-container {
        width: 100%;
        border: 5px solid #616468;
        border-radius: 20px;
        background: url(/images/AdminDashboardBackground.jpg) no-repeat center center;
        background-size: cover;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    .dashboard-admin-container {
        width: 80%;
        min-height: 450px;
        margin: 10px;
        padding: 10px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    .dashboard-admin-title {
        width: 80%;
        color: #ffd484;
        text-align: center;
        margin: 10px;
        font-size: 20px;
    }

    .text-intro-container {
        width: 80%;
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
        flex: 1;
        width: 80%;
        margin: 10px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        flex-wrap: nowrap;
        align-items: center;
    }

    .button-router-container {
        flex: 1;
        width: 100%;
        margin: 5px;
        padding: 20px;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 2fr));
        grid-template-rows: auto auto;
        column-gap: 10px;
        border: 1px solid aliceblue;
        border-radius: 10px;
        background: rgb(0 0 0 / 80%);
        box-shadow: 0 12px 50px rgb(0 0 0 / 35%);
        grid-auto-flow: row;
        justify-items: center;
        align-items: center;
        justify-content: center;
        align-content: stretch;
    }

    .button-go-users-list {
        width: 100%;
        background: linear-gradient(90deg, #006eff, #007e11);
        color: white;
        padding: 15px;
        border: 1px solid aliceblue;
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
        width: 100%;
        background: linear-gradient(90deg, #9a4500, #c41d00);
        color: white;
        padding: 15px;
        border: 1px solid aliceblue;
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

    .button-go-monsters-list {
        width: 100%;
        background: linear-gradient(90deg, #0f0e0e, #8b0000);
        color: white;
        padding: 15px;
        border: 1px solid aliceblue;
        border-radius: 5px;
        cursor: pointer;
        text-decoration: none;
        transition: all 0.3s ease;
        text-shadow: 0px 4px 5px #000;
    }

    .button-go-monsters-list:hover {
        background: linear-gradient(90deg, #8b0000, #0f0e0e);
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
    }

    .button-go-items-list {
        width: 100%;
        background: linear-gradient(90deg, #4b0082, #3134f7);
        color: white;
        padding: 15px;
        border: 1px solid aliceblue;
        border-radius: 5px;
        cursor: pointer;
        text-decoration: none;
        transition: all 0.3s ease;
        text-shadow: 0px 4px 5px #000;
    }

    .button-go-items-list:hover {
        background: linear-gradient(90deg, #3134f7, #4b0082);
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
    }

    .button-go-game-shop-list {
        width: 100%;
        background: linear-gradient(90deg, #218a07, #cfb105);
        color: white;
        padding: 15px;
        border: 1px solid aliceblue;
        border-radius: 5px;
        cursor: pointer;
        text-decoration: none;
        transition: all 0.3s ease;
        text-shadow: 0px 4px 5px #000;
        grid-column: -1 / 1;
    }

    .button-go-game-shop-list:hover {
        background: linear-gradient(90deg, #cfb105, #218a07);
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
            padding: 6px;
        }

        .text-intro-container {
            width: 100%;
            margin: 5px;
        }

        .text-intro {
            font-size: small;
        }

        .button-actions-container {
            width: 100%;
            margin: 5px;
            flex: 0;
        }

        .button-router-container {
            margin: 5px;
            padding: 5px;
            flex: 0;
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

        .button-go-monsters-list {
            width: 80%;
            font-size: small;
            padding: 10px;
            margin: 10px;
        }

        .button-go-loots-list {
            width: 80%;
            font-size: small;
            padding: 10px;
            margin: 10px;
        }

    }

</style>
