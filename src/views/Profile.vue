<script setup>

import HeaderDefault from '@/components/DefaultHeader.vue';
import MainProfile from '@/components/MainProfile.vue';
import DefaultFooter from '@/components/DefaultFooter.vue';
import BaseModal from '@/components/BaseModal.vue';

import { useRouter } from 'vue-router';
import { useHead } from '@vueuse/head';

const router = useRouter();

function deconnexion(){
    localStorage.removeItem("utilisateurConnecte");
    router.push('/');
}

useHead({
    title: 'Portail Isekai - Profil',
    meta: [
        // Metadonnées de la page de profil
        { name: 'description', content: 'Profile de l\'aventurier ! un monde parallèle d\'aventure et de magie vous attend. Découvrez votre carte de guilde personnalisée avec vos informations de héros !' },
        { name: 'keywords', content: 'Isekai, profile, carte, héros, magie, aventures, statistiques, personnalisation' },
        // Métadonnées Open Graph pour les réseaux sociaux
        { property: 'og:title', content: 'Profil - Portail Isekai' },
        { property: 'og:description', content: 'Découvrez votre profil et vos aventures dans le monde fantastique de l\'Isekai.' },
        { property: 'og:image', content: '../images/PaysageIsekai_2.jpg' }
    ]
});

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page (header, main, footer) -->

        <HeaderDefault title="🎉 Votre profil d'aventurier ! 🎉" intro="Voici votre carte de guilde avec vos informations :"/>

        <MainProfile/>

        <DefaultFooter :showHomeButton="false">

            <button class="btn-deconnexion" @click="deconnexion" >🚪 Déconnexion</button>

        </DefaultFooter>

    </div>

</template>

<style scoped>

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