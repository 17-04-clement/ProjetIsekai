<script setup>

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    // Composants qui composent la page de la liste des donjons du jeu.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import DungeonListContent from '@/views/page-contents/DungeonListContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Liste des donjons du jeu',
        meta: [
            // Metadonnées de la page de la liste des donjons.
            { name: 'description', content: 'Liste des donjons du jeu : voir et gérer les donjons du jeu isekai.' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, liste des donjons, gestion admin' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Liste des donjons du jeu - Isekai' },
            { property: 'og:description', content: 'EListe des donjons du jeu : voir et gérer les donjons du jeu isekai.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page -->

        <!-- En-tête de la page -->
        <DefaultHeader title="Liste des donjons Isekai" intro="Voici la liste des donjons inscrits dans l'Isekai :"/>

        <!-- Contenu principal -->
        <DungeonListContent/>

        <!-- Pied de page -->
        <DefaultFooter :showHomeButton="false" :showBackDashboardAdminButton="true"/>

    </div>

</template>

<style scoped>

</style>
