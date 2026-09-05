<script setup>

import HeaderDefault from '@/components/DefaultHeader.vue';
import DefaultFooter from '@/components/DefaultFooter.vue';

import { useHead } from '@vueuse/head';

useHead({
    title: 'Portail Isekai - Profil Update',
    meta: [
        // Metadonnées de la page de profil update
        { name: 'description', content: 'Menu pour mettre à jour le profile de l\'aventurier ! un monde parallèle d\'aventure et de magie vous attend. Mettez à jour vos informations de héros !' },
        { name: 'keywords', content: 'Isekai, profile, carte, héros, magie, aventures, statistiques, modification' },
        // Métadonnées Open Graph pour les réseaux sociaux
        { property: 'og:title', content: 'Profil Update - Portail Isekai' },
        { property: 'og:description', content: 'Découvrez le menu pour modifier le profil dans le monde fantastique de l\'Isekai.' },
        { property: 'og:image', content: '../images/PaysageIsekai_2.jpg' }
    ]
});

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page (header, main, footer) -->

        <HeaderDefault title="🎉 Votre profil d'aventurier ! 🎉" intro="Mettre à jour vos informations !"/>

        <RouterView/>

        <DefaultFooter :showHomeButton="false" :showBackProfileButton="true"/>

    </div>

</template>

<style scoped>

</style>