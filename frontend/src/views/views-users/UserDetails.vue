<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Permet d'accéder aux informations de la route actuelle (chemin, paramètres et query), notamment pour gérer les redirections.
    import { useRoute } from 'vue-router';

    // Importe les composants qui constituent la structure et le contenu de la page de détail d'un utilisateur.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import UserDetailsContent from '@/views/page-contents/users/UserDetailsContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Détail de l’aventurier',
        meta: [
            // Metadonnées de la page de détail d'un utilisateur.
            { name: 'description', content: 'Consultez les informations détaillées d’un aventurier de l’Isekai.' },
            { name: 'keywords', content: 'Isekai, aventurier, utilisateur, détail, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Detail Utilisateur - Isekai' },
            { property: 'og:description', content: 'Consultez les informations détaillées d’un aventurier de l’Isekai.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

    // Initialisation de la route actuelle.
    const route = useRoute();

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
        <UserDetailsContent/>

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
