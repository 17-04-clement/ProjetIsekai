<script setup>

import HeaderDefault from '@/components/DefaultHeader.vue';
import MainConnexion from '@/components/MainConnexion.vue';
import DefaultFooter from '@/components/DefaultFooter.vue';

import { useHead } from '@vueuse/head';

useHead({
    title: 'Portail Isekai - Connexion',
    meta: [
        // Metadonnées de la page de connexion
        { name: 'description', content: 'Connectez-vous à votre compte Isekai pour accéder à votre univers fantastique.' },
        { name: 'keywords', content: 'Isekai, connexion, compte, formulaire, héros, aventure, magie' },
        // Métadonnées Open Graph pour les réseaux sociaux
        { property: 'og:title', content: 'Connexion - Portail Isekai' },
        { property: 'og:description', content: 'Connectez-vous à votre compte Isekai et continuez votre aventure.' },
        { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
    ]

})

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <HeaderDefault title="🌌 Portail de connexion 🌌" intro="Connectez-vous pour accéder à votre univers fantastique."/>
        
        <MainConnexion />

        <DefaultFooter />

    </div>

</template>

<style scoped>
</style>