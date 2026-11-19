<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page d'ajout d'un butin.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import AddLootContent from '@/views/page-contents/loots/AddLootContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Ajout d\'un butin dans l\'isekai',
        meta: [
            // Metadonnées de la page d'ajout d'un butin.
            { name: 'description', content: 'Ajoutez un nouveau butin dans l\'isekai pour que les aventuriers le découvrent !' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, ajout, butin' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Ajout - Isekai' },
            { property: 'og:description', content: 'Ajoutez un nouveau butin dans l\'isekai pour que les aventuriers le découvrent !' },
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
            title="Ajout d'un nouveau butin"
            intro="Ajouter un nouveau butin dans l'isekai !"
        />

        <!-- Contenu principal -->
        <AddLootContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardLootList="true"
        />

    </div>
    
</template>

<style scoped>

</style>
