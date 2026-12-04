<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page de mise à jour d'un objet.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import UpdateItemContent from '@/views/page-contents/items/UpdateItemContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Modification d\'un objet de l\'Isekai',
        meta: [
            // Metadonnées de la page de mise à jour d'un objet de l'Isekai.
            { name: 'description', content: 'Modifiez un objet de l\'Isekai pour que les aventuriers voient les changements !' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, modification, objet'},
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Modification d\'un objet - Isekai' },
            { property: 'og:description', content: 'Modifiez l\'objet de l\'Isekai pour que les aventuriers voient les changements !' },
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
            title="Modification d'un objet de l'Isekai"
            intro="Modifiez l'objet dans l'isekai pour l'améliorer !"
        />

        <!-- Contenu principal -->
        <UpdateItemContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardItemList="true"
        />

    </div>
    
</template>

<style scoped>

</style>
