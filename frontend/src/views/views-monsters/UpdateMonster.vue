<script setup>
    
    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page de mise à jour d'un monstre.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import UpdateMonsterContent from '@/views/page-contents/monsters/UpdateMonsterContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Modification d\'un monstre',
        meta: [
            // Metadonnées de la page de mise à jour d'un monstre.
            { name: 'description', content: 'Modifiez un monstre dans l\'isekai pour que les aventuriers voient les changements !' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, modification, monstre'},
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Modification d\'un monstre - Isekai' },
            { property: 'og:description', content: 'Modifiez un monstre dans l\'isekai pour que les aventuriers voient les changements !' },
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
            title="Modification d'un monstre"
            intro="Modifiez le monstre dans l'isekai pour l'améliorer !"
        />

        <!-- Contenu principal -->
        <UpdateMonsterContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardMonsterList="true"
        />

    </div>
    
</template>

<style scoped>

</style>
