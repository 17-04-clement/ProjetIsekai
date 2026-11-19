<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';
    
    // Importe les composants qui constituent la structure et le contenu de la page de la liste des utilisateurs.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import UserListContent from '@/views/page-contents/users/UserListContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Liste des aventuriers',
        meta: [
            // Metadonnées de la page de la liste des utilisateurs.
            { name: 'description', content: 'Gérer et consulté les aventuriers en tant qu\'adminitrateur de l\'Isekai !' },
            { name: 'keywords', content: 'Isekai, magie, aventures, administrateur, utilisateurs, aventuriers, liste' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'User List - Isekai' },
            { property: 'og:description', content: 'Gérer et consulté les aventuriers en tant qu\'adminitrateur de l\'Isekai !' },
            { property: 'og:image', content: '../images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page -->

        <!-- En-tête de la page -->
        <DefaultHeader
            title="Liste des aventuriers"
            intro="Voici la liste des aventuriers inscrits dans l'Isekai :"
        />

        <!-- Contenu principal -->
        <UserListContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardAdminButton="true"
        />

    </div>

</template>

<style scoped>

</style>
