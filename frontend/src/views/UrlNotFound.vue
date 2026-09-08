<script setup>

import DefaultHeader from '@/components/DefaultHeader.vue';
import MainUrlNotFound from '@/components/MainUrlNotFound.vue';
import DefaultFooter from '@/components/DefaultFooter.vue';

import { useHead } from '@vueuse/head';

useHead({
    title: 'Portail Isekai - URL non trouvé',
    meta: [
        // Metadonnées de la page d'accueil
        { name: 'description', content: 'Portail vers un univers Isekai : commencez votre aventure fantastique et découvrez des mondes inconnus.' },
        { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, portail, monde inconnu' },
        // Métadonnées Open Graph pour les réseaux sociaux
        { property: 'og:title', content: 'URL non trouvé - Portail Isekai' },
        { property: 'og:description', content: 'La page que vous recherchez n\'existe pas dans l\'univers Isekai.' },
        { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
    ]
});

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page (header, main, footer) -->

        <DefaultHeader title="🌌 Portail Isekai 🌌" intro="Vous êtes perdu dans l'univers Isekai, retrouvez votre chemin !"/>

        <MainUrlNotFound/>

        <DefaultFooter :showHomeButton="false" :showNotFoundReturnButton="true"/>

    </div>

</template>

<style scoped>
</style>
