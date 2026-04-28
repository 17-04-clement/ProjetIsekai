<script setup>

import HeaderDefault from '@/components/DefaultHeader.vue';
import MainAcceuil from '@/components/MainAcceuil.vue';
import DefaultFooter from '@/components/DefaultFooter.vue';

import { useHead } from '@vueuse/head';

useHead({
    title: 'Portail Isekai - Accueil',
    meta: [
        // Metadonnées de la page d'accueil
        { name: 'description', content: 'Portail vers un univers Isekai : commencez votre aventure fantastique et découvrez des mondes inconnus.' },
        { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, portail, monde inconnu' },
        // Métadonnées Open Graph pour les réseaux sociaux
        { property: 'og:title', content: 'Accueil - Portail Isekai' },
        { property: 'og:description', content: 'Entrez dans un nouveau monde fantastique rempli d\'aventures et de mystères. Découvrez notre portail vers l\'univers Isekai et commencez votre voyage dès aujourd\'hui !' },
        { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
    ]
});

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page (header, main, footer) -->

        <HeaderDefault title="🌌 Portail Isekai 🌌" intro="Entrez dans un nouveau monde... si vous osez."/>

        <MainAcceuil/>

        <DefaultFooter :showHomeButton="false"/>

    </div>
    
</template>

<style scoped>

</style>