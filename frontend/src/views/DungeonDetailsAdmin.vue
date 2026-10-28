<script setup>

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    // Composants qui composent la page de détail d'un donjon.
    import DefaultFooter from '@/components/DefaultFooter.vue';
    import DungeonDetailsAdminContent from '@/views/page-contents/DungeonDetailsAdminContent.vue';
    import DefaultHeader from '@/components/DefaultHeader.vue';

    import { useRoute } from 'vue-router';

    const route = useRoute();

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Détail du donjon',
        meta: [
            // Metadonnées de la page de détail d'un donjon.
            { name: 'description', content: 'Consultez les informations détaillées d’un donjon de l’Isekai.' },
            { name: 'keywords', content: 'Isekai,  aventure, fantastique, donjon, détail, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Detail Donjon - Isekai' },
            { property: 'og:description', content: 'Consultez les informations détaillées d’un donjon de l’Isekai.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page -->

        <!-- En-tête de la page -->
        <DefaultHeader 
            title="Détail du donjon" 
            intro="Découvrez les informations de ce donjon de l’Isekai." 
        />

        <!-- Contenu principal -->
        <DungeonDetailsAdminContent />
        
        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardDungeonList="true"
            :backDashboardDungeonListQuery="route.query"
        />

    </div>

</template>

<style scoped>

</style>
