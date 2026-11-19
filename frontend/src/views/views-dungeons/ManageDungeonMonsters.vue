<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Permet d'accéder aux informations de la route actuelle (chemin, paramètres et query), notamment pour gérer les redirections.
    import { useRoute } from 'vue-router';

    // Importe les composants qui constituent la structure et le contenu de la page de gestion des monstres du donjon.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import ManageDungeonMonstersContent from '@/views/page-contents/dungeons/ManageDungeonMonstersContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';
    
    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: "Portail Isekai - Gestion des monstres du donjon",
        meta: [
            // Metadonnées de la page de gestion des monstres du donjon.
            { name: 'description', content: 'Consultez et gérer les informations des monstre du donjon de l\'Isekai.' },
            { name: 'keywords', content: 'Isekai, monstre, détail, gestion, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Gestion des monstres du donjon - Isekai'  },
            { property: 'og:description', content: 'Consultez et gérer les informations des monstre du donjon de l\'Isekai.' },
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
            title="Gestion des monstres du donjon"
            intro="Consultez et gérer les informations des monstre du donjon."
        />

        <!-- Contenu principal -->
        <ManageDungeonMonstersContent/>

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
