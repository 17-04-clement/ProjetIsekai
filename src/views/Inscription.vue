<script setup>

import HeaderInscription from '@/components/HeaderInscription.vue';
import MainInscription from '@/components/MainInscription.vue';
import FooterInscription from '@/components/FooterInscription.vue';

import { useHead } from '@vueuse/head';

useHead({
    title: 'Portail Isekai - Inscription',
    meta: [
        // Metadonnées de la page d'inscription
        { name: 'description', content: 'Formulaire d\'inscription pour rejoindre l\'Isekai, un monde parallèle d\'aventure et de magie. Remplissez le formulaire pour devenir un héros !' },
        { name: 'keywords', content: 'Isekai, inscription, formulaire, héros, aventure, magie' },
        // Métadonnées Open Graph pour les réseaux sociaux
        { property: 'og:title', content: 'Inscription - Portail Isekai' },
        { property: 'og:description', content: 'Entrez dans un nouveau monde fantastique rempli d\'aventure et de magie.' },
        { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
    ]
});

</script>

<template>
    
    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page (header, main, footer et la modal de connexion ou d'inscription) -->

        <HeaderInscription />

        <MainInscription />

        <FooterInscription />

    </div>

</template>

<style scoped>
</style>