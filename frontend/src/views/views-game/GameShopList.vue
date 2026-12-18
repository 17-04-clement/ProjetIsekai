<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page de gestion des objets du magasin du jeu.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import GameShopListContent from '@/views/page-contents/game/GameShopListContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';
    
    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: "Portail Isekai - Gestion des objets du magasin",
        meta: [
            // Metadonnées de la page de gestion des objets du magasin du jeu.
            { name: 'description', content: 'Consultez et gérer les objets dans le magasin du jeu de l\'Isekai.' },
            { name: 'keywords', content: 'Isekai, monstre, détail, gestion, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Gestion des objets du magasin du jeu - Isekai'  },
            { property: 'og:description', content: 'Consultez et gérer les objets dans le magasin du jeu de l\'Isekai.' },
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
            title="Liste des objets du magasin"
            intro="Consultez et gérer les informations des objets du magasin de l'Isekai."
        />

        <!-- Contenu principal -->
        <GameShopListContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardAdminButton="true"
        />

    </div>

</template>

<style scoped>

</style>
