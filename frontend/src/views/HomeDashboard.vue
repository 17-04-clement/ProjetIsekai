<script setup>

import HeaderDefault from '@/components/DefaultHeader.vue';
import MainDashboard from '@/components/MainDashboard.vue';
import FooterDefault from '@/components/DefaultFooter.vue';

import { useHead } from '@vueuse/head';

useHead({
    title: 'Portail Isekai - Accueil',
    meta: [
        // Metadonnées de la page d'accueil
        { name: 'description', content: 'Tableau de bord de l\'univers Isekai : commencez votre aventure fantastique et découvrez des mondes inconnus.' },
        { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, tableau de bord, monde inconnu' },
        // Métadonnées Open Graph pour les réseaux sociaux
        { property: 'og:title', content: 'Dashboard - Tableau de bord Isekai' },
        { property: 'og:description', content: 'Voici votre tableau de bord, gérez votre aventure ici.' },
        { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
    ]
});

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page (header, main, footer) -->

        <HeaderDefault title="🌌 Tableau de bord Isekai 🌌" intro="Voici votre tableau de bord, gérez votre aventure ici."/>

        <MainDashboard/>

        <FooterDefault :showHomeButton="false"/>

    </div>

</template>