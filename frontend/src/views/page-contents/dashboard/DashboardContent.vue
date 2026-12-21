<script setup>

    // Importation du/des composable(s) pour le composant.
    import { useUserCurrent } from '@/composables/profile/useUserCurrent.js';
    import { useAuth } from '@/composables/auth/useAuth.js';

    // Importation du/des fonction(s) utilitaire(s)
    import { formatKey } from '@/utils/helpers.js';

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        user,
        loading
    } = useUserCurrent();

    const {
        logout
    } = useAuth();

</script>

<template>

    <main>

        <div class="dashboard-content-container">

            <div v-if="loading">Chargement...</div>

            <section class="dashboard-container" v-else-if="user?.role === 'admin'">

                <h3 class="dashboard-title">Bienvenue sur le tableau de bord Isekai ! Aventurier {{ formatKey(user.lastname) }} {{ formatKey(user.firstname) }}</h3>

                <div class="dashboard-text-intro">

                    <p class="text-intro">Vous êtes maintenant dans votre espace personnel et administrateur de l'isekai.</p>

                    <p class="text-intro">Vous pouvez consulter votre profil, mettre à jour vos informations, gérer l'administration ou vous déconnecter.</p>

                </div>


                <div class="btn-container-actions">

                    <div class="btn-router-container">

                        <router-link class="button-go-profile" :to="{ path: '/dashboard/profile' }">Accéder à mon profil aventurier</router-link>

                        <router-link class="button-go-admin" :to="{ path: '/dashboard/admin/home' }">Accéder à l'administration de l'isekai</router-link>

                    </div>

                    <router-link class="button-go-game" :to="{ path: '/dashboard/game' }">✨ Rejoindre votre aventure isekai !!! ✨</router-link>

                    <button class="btn-deconnexion" @click="logout" >🚪 Déconnexion</button>

                </div>

            </section>

            <section class="dashboard-container" v-else-if="user?.role === 'user'">

                <h3 class="dashboard-title">Bienvenue sur le tableau de bord Isekai ! Aventurier {{ formatKey(user.lastname) }} {{ formatKey(user.firstname) }}</h3>

                <div class="dashboard-text-intro">

                    <p class="text-intro">Vous êtes maintenant dans votre espace personnel de l'isekai.</p>

                    <p class="text-intro">Vous pouvez consulter votre profil, mettre à jour vos informations ou vous déconnecter.</p>

                </div>

                <div class="btn-container-actions">

                    <div class="btn-router-container">

                        <router-link class="button-go-profile" :to="{ path: '/dashboard/profile' }">Accéder à mon profil aventurier</router-link>

                    </div>

                    <router-link class="button-go-game" :to="{ path: '/dashboard/game' }">✨ Rejoindre votre aventure isekai !!! ✨</router-link>

                    <button class="btn-deconnexion" @click="logout" >🚪 Déconnexion</button>

                </div>

            </section>

        </div>

    </main>

</template>

<style scoped>

    .dashboard-content-container {
        width: 100%;
        border: 5px solid #616468;
        border-radius: 20px;
        background: url(/images/UserDashboardBackground.jpg) no-repeat center center;
        background-size: cover;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    .dashboard-text-intro {
        margin: 20px;
        text-align: center;
        color: #ffffff;
    }

    .text-intro {
        margin: 10px 0;
        font-size: 18px;
        color: #ffffff;
    }

    .dashboard-title {
        color: #ffd484;
        margin: 30px 10px 0px 10px;
        font-size: 20px;
    }

    .dashboard-container {
        width: 80%;
        margin: 10px;
        padding: 10px;
        display: flex;
        flex-direction: column;
        align-items: stretch;
    }

    .button-go-profile {
        font-family: Cinzel, serif;
        font-weight: bold;
        font-size: 15px;
        text-transform: uppercase;
        color: rgb(224, 247, 250);
        padding: 12px 24px;
        border-radius: 8px;
        border: 2px solid rgb(176, 190, 197);
        background: linear-gradient(135deg, rgb(13, 71, 161), rgb(0, 33, 113));
        box-shadow: rgba(0, 188, 212, 0.5) 0px 0px 12px, rgba(0, 0, 0, 0.5) 0px 0px 10px inset;
        text-shadow: rgba(0, 188, 212, 0.8) 0px 0px 5px, rgb(0, 0, 0) 2px 2px 4px;
        cursor: pointer;
        text-decoration: none;
        display: inline-block;
        margin: 8px;
        transition: 0.3s;
    }

    .button-go-profile:hover {
        background: linear-gradient(90deg, #0a72e9, #1096e4);
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
    }

    .button-go-admin {
        font-family: Cinzel, serif;
        font-weight: bold;
        font-size: 15px;
        text-transform: uppercase;
        color: rgb(255, 243, 224);
        padding: 12px 24px;
        border-radius: 8px;
        border: 2px solid rgb(255, 171, 0);
        background: linear-gradient(rgb(211, 47, 47) 0%, rgb(123, 26, 26) 100%);
        box-shadow: rgba(255, 87, 34, 0.6) 0px 0px 15px, rgba(0, 0, 0, 0.4) 0px 0px 10px inset;
        text-shadow: rgba(255, 152, 0, 0.6) 0px 0px 8px, rgb(0, 0, 0) 2px 2px 4px;
        cursor: pointer;
        text-decoration: none;
        display: inline-block;
        margin: 8px;
        transition: 0.3s;
    }

    .button-go-admin:hover {
        background: linear-gradient(90deg, #ee1818, #f85509);
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
    }

    .button-go-game {
        align-content: center;
        height: 150px;
        width: auto;
        font-size: 20px;
        color: #fff;
        cursor: pointer;
        font-family: 'Cinzel', serif;
        font-weight: 700;
        text-transform: uppercase;
        text-shadow: 2px 2px 4px #000;
        text-decoration: none;
        display: inline-block;
        padding: 12px 25px;
        background: linear-gradient(180deg, #443322 0%, #221100 100%);
        border: 3px double #d4af37; /* Or */
        border-radius: 8px;
        box-shadow: 0 0 15px rgba(212, 175, 55, 0.4), inset 0 0 5px rgba(255, 255, 255, 0.2);
        transition: all 0.3s ease;
    }

    .button-go-game:hover {
        background: linear-gradient(90deg, #f5a623, #eccc12);
        transform: scale(1.05);
        color:#fff;
        font-weight: bold;
    }

    .btn-container-actions {
        flex: 1;
        display: flex;
        gap: 15px;
        align-items: center;
        flex-direction: column;
        justify-content: space-around;
    }

    .btn-deconnexion {
        background: linear-gradient(135deg, rgb(139, 0, 0), rgb(51, 0, 0));
        border: 3px double rgb(255, 215, 0);
        border-radius: 8px;
        color: rgb(255, 255, 255);
        font-family: Cinzel, serif;
        font-weight: bold;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        box-shadow: rgba(255, 0, 0, 0.4) 0px 0px 15px, rgb(255, 215, 0) 0px 0px 5px inset;
        text-shadow: rgb(0, 0, 0) 2px 2px 4px;
        transition: 0.3s;
        display: inline-block;
        text-decoration: none;
    }

    .btn-deconnexion:hover {
        background: linear-gradient(90deg, #7b3af5, #f73434);
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
    }

    .btn-router-container {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-evenly;
    }

    @media (max-width: 640px) {

        .dashboard-title {
            font-size: 14px;
            padding: 20px;
        }
        
        .dashboard-container {
            width: auto;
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
            gap: 0px;
        }

        .button-go-game {
            height: 100px;
            font-size: small;
        }

        .button-go-profile, .button-go-admin {
            margin: 8px;
            padding: 8px;
            font-size: 10px;
        }

        .btn-deconnexion {
            font-size: small;
        }
        
    }

</style>
