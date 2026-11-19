<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page d'ajout d'un donjon.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import AddDungeonContent from '@/views/page-contents/dungeons/AddDungeonContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Ajout d\'un donjon dans l\'isekai',
        meta: [
            // Metadonnées de la page d'ajout d'un donjon.
            { name: 'description', content: 'Ajoutez un nouveau donjon dans l\'isekai pour que les aventuriers le découvre !' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, ajout, donjon' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Ajout - Isekai' },
            { property: 'og:description', content: 'Ajoutez un nouveau donjon dans l\'isekai pour que les aventuriers le découvre !' },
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
            title="Ajout d'un nouveau donjon"
            intro="Ajouter un nouveau donjon dans l'isekai !"
        />

        <!-- Contenu principal -->
        <AddDungeonContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardDungeonList="true"
        />

    </div>
    
</template>

<style scoped>

</style>
