<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page d'ajout d'un objet au magasin dans l'Isekai.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import GameShopAddItemContent from '@/views/page-contents/game/GameShopAddItemContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Ajout d\'un objet au magasin',
        meta: [
            // Metadonnées de la page d'ajout d'un objet au magasin.
            { name: 'description', content: 'Ajoutez un nouveau objet dans le magasin de l\'isekai pour que les aventuriers les achètent !' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, ajout, magasin, objet' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Ajout objet au magasin - Isekai' },
            { property: 'og:description', content: 'Ajoutez un nouveau objet dans le magasin de l\'isekai pour que les aventuriers les achètent !' },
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
            title="Ajout d'un nouvel objet au magasin"
            intro="Ajouter un nouvel objet au magagin dans l'Isekai !"
        />

        <!-- Contenu principal -->
        <GameShopAddItemContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardShopItemList="true"
        />

    </div>
    
</template>

<style scoped>

</style>
