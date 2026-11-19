<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Permet d'accéder aux informations de la route actuelle (chemin, paramètres et query), notamment pour gérer les redirections.
    import { useRoute } from 'vue-router';

    // Importe les composants qui constituent la structure et le contenu de la page de détail d'un donjon en mode administrateur.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import DungeonDetailsAdminContent from '@/views/page-contents/dungeons/DungeonDetailsAdminContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Détail du donjon admin',
        meta: [
            // Metadonnées de la page de détail d'un donjon en mode administrateur.
            { name: 'description', content: 'Consultez les informations détaillées d’un donjon de l’Isekai.' },
            { name: 'keywords', content: 'Isekai,  aventure, fantastique, donjon, détail, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Detail Donjon - Isekai' },
            { property: 'og:description', content: 'Consultez les informations détaillées d’un donjon de l’Isekai.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

    // Initialisation de la route actuelle.
    const route = useRoute();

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
        <DungeonDetailsAdminContent/>
        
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
