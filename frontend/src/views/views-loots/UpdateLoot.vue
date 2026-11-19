<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page de mise à jour d'un butin.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import UpdateLootContent from '@/views/page-contents/loots/UpdateLootContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Modification d\'un butin',
        meta: [
            // Metadonnées de la page de mise à jour d'un butin.
            { name: 'description', content: 'Modifiez un butin dans l\'isekai pour que les aventuriers voient les changements !' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, modification, butin'},
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Modification d\'un butin - Isekai' },
            { property: 'og:description', content: 'Modifiez un butin dans l\'isekai pour que les aventuriers voient les changements !' },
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
            title="Modification d'un butin"
            intro="Modifiez le butin dans l'isekai pour l'améliorer !"
        />

        <!-- Contenu principal -->
        <UpdateLootContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardLootList="true"
        />

    </div>
    
</template>

<style scoped>

</style>
