<script setup>

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';
    import { useRoute } from 'vue-router';

    // Composants qui composent la page de détail d'un utilisateur.
    import DefaultFooter from '@/components/DefaultFooter.vue';
    import UserDetailsContent from '@/views/page-contents/UserDetailsContent.vue';
    import DefaultHeader from '@/components/DefaultHeader.vue';

    const route = useRoute();

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Détail de l’aventurier',
        meta: [
            { name: 'description', content: 'Consultez les informations détaillées d’un aventurier de l’Isekai.' },
            { name: 'keywords', content: 'Isekai, aventurier, utilisateur, détail, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Detail Utilisateur - Isekai' },
            { property: 'og:description', content: 'Consultez les informations détaillées d’un aventurier de l’Isekai.' },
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
            title="Détail de l’aventurier"
            intro="Consultez la fiche de cet aventurier de l’Isekai."
        />

        <!-- Contenu principal -->
        <UserDetailsContent />

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardUserList="true"
            :backDashboardUserListQuery="route.query"
        />

    </div>

</template>

<style scoped>

</style>
