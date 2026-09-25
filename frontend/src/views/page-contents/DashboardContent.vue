<script setup>

    import { useCurrentUser } from '@/composables/useCurrentUser.js'
    import { useAuth } from '@/composables/useAuth.js'

    import { formatKey } from '@/utils/helpers.js'

    const { user, loading } = useCurrentUser()
    const { logout } = useAuth()

</script>

<template>

    <main>

        <h3 class="dashboard-title">Bienvenue sur le tableau de bord Isekai !</h3>

        <div v-if="loading">Chargement...</div>

        <div class="dashboard-container" v-else-if="user?.role === 'admin'">

            <div class="dashboard-text-intro">

                <h1 class="text-intro">Bonjour Aventurier {{ formatKey(user.lastname) }} {{ formatKey(user.firstname) }}</h1>

                <p class="text-intro">Vous êtes maintenant dans votre espace personnel et administrateur de l'isekai.</p>

                <p class="text-intro">Vous pouvez consulter votre profil, mettre à jour vos informations, gérer l'administration ou vous déconnecter.</p>
                
            </div>
            

            <div class="btn-container-actions">

                <div class="btn-router-container">

                    <router-link class="button-go-profile" :to="{ path: '/dashboard/profile' }">Accéder à mon profil aventurier</router-link>

                    <router-link class="button-go-admin" :to="{ path: '/dashboard/admin/home' }">Accéder à l'administration de l'isekai</router-link>
                
                </div>

                <router-link class="button-go-game" :to="{ path: '/dashboard/game' }">Plonger dans la mini aventure de l'isekai</router-link>
                
                <button class="btn-deconnexion" @click="logout" >🚪 Déconnexion</button>

            </div>

        </div>

        <div class="dashboard-container" v-else-if="user?.role === 'user'">

            <div class="dashboard-text-intro">

                <p class="text-intro">Bonjour Aventurier {{ formatKey(user.lastname) }} {{ formatKey(user.firstname) }}</p>

                <p class="text-intro">Vous êtes maintenant dans votre espace personnel de l'isekai.</p>

                <p class="text-intro">Vous pouvez consulter votre profil, mettre à jour vos informations ou vous déconnecter.</p>
                
            </div>
            

            <div class="btn-container-actions">

                <div class="btn-router-container">

                    <router-link class="button-go-profile" :to="{ path: '/dashboard/profile' }">Accéder à mon profil aventurier</router-link>

                </div>

                <router-link class="button-go-game" :to="{ path: '/dashboard/game' }">Plonger dans la mini aventure de l'isekai</router-link>
                
                <button class="btn-deconnexion" @click="logout" >🚪 Déconnexion</button>

            </div>
            
        </div>

    </main>

</template>

<style scoped>

    .dashboard-text-intro {
        margin: 20px;
        text-align: center;
        color: #ffffff;
    }

    .text-intro {
        margin: 10px 0;
        font-size: 18px;
        text-align: center;
        color: #ffffff;
    }

    .dashboard-title {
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

    .button-go-admin {
        margin: 20px 10px 20px 10px;
        padding: 10px 20px;
        font-size: 20px;
        background: linear-gradient(90deg, #f85509, #ee1818);
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        text-decoration: none;
        transition: all 0.3s ease;
    }

    .button-go-admin:hover {
        background: linear-gradient(90deg, #ee1818, #f85509);
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
    }

    .button-go-game {
        align-content: center;
        height: 200px;
        width: 200px;
        margin: 20px 10px 20px 10px;
        padding: 10px 20px;
        font-size: 25px;
        background: linear-gradient(90deg, #ffea02, #f89f10);
        color: #0a72e9;
        border: 2px solid #585857;
        border-radius: 10px;
        cursor: pointer;
        text-decoration: none;
        transition: all 0.3s ease;
    }

    .button-go-game:hover {
        background: linear-gradient(90deg, #f5a623, #ffea02);
        transform: scale(1.05);
        color:#054c9c;
        font-weight: bold;
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
    }

    .btn-container-actions {
        flex: 1;
        display: flex;
        gap: 20px;
        align-items: center;
        flex-direction: column;
        justify-content: space-between;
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

    .btn-router-container {
        display: flex;
        align-items: center;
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
            gap: 0px;
        }

        .button-go-game {
            height: 150px;
            width: 150px;
            font-size: small;
        }

        .button-go-profile, .button-go-admin {
            margin: 10px;
            padding: 10px;
            font-size: 12px;
        }

        .btn-deconnexion {
            font-size: small;
        }
        
    }

</style>
