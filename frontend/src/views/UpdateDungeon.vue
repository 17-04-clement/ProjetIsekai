<script setup>
    
    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    // Composants qui composent la page de mise à jour d'un donjon.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import UpdateDungeonContent from '@/views/page-contents/UpdateDungeonContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Modification d\'un donjon',
        meta: [
            // Metadonnées de la page de mise à jour d'un donjon.
            { name: 'description', content: 'Modifiez un donjon dans l\'isekai pour que les aventuriers voient les changements !' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, modification, donjon'},
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Modification d\'un donjon - Isekai' },
            { property: 'og:description', content: 'Modifiez un donjon dans l\'isekai pour que les aventuriers voient les changements !' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page -->

        <!-- En-tête de la page -->
        <DefaultHeader title="Modification d'un donjon" intro="Modifiez le donjon dans l'isekai pour l'améliorer !"/>

        <!-- Contenu principal -->
        <UpdateDungeonContent/>

        <!-- Pied de page -->
        <DefaultFooter :showHomeButton="false" :showBackDashboardDungeonList="true"/>

    </div>
    
</template>

<style scoped>

</style>
