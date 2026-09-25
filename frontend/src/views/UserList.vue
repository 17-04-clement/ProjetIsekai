<script setup>

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';
    
    // Composants qui composent la page de la liste des utilisateurs.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import UserListContent from '@/views/page-contents/UserListContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Liste Utilisateurs',
        meta: [
            // Metadonnées de la page de la liste des utilisateurs.
            { name: 'description', content: 'Profile de l\'aventurier ! un monde parallèle d\'aventure et de magie vous attend. Découvrez votre carte de guilde personnalisée avec vos informations de héros !' },
            { name: 'keywords', content: 'Isekai, magie, aventures, administrateur, utilisateurs, liste' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'User List - Portail Isekai' },
            { property: 'og:description', content: 'Découvrez la liste des utilisateurs du portail Isekai.' },
            { property: 'og:image', content: '../images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page -->

        <!-- En-tête de la page -->
        <DefaultHeader title="Liste des aventuriers" intro="Voici la liste des aventuriers inscrits dans l'Isekai :"/>

        <!-- Contenu principal -->
        <UserListContent/>

        <!-- Pied de page -->
        <DefaultFooter :showHomeButton="false" :showBackDashboardAdminButton="true"/>

    </div>

</template>

<style scoped>

</style>
