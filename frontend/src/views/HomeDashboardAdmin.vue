<script setup>
    
    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    // Composants qui composent la page du tableau de bord utilisateur admin.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import DashboardAdminContent from '@/views/page-contents/DashboardAdminContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    useHead({
        title: 'Portail Isekai - Tableau de bord Admin',
        meta: [
            // Metadonnées de la page du tableau de bord utilisateur admin.
            { name: 'description', content: 'Tableau de bord de l\'univers Isekai : consulter votre tableau de bord administratif fantastique et découvrez l\'isekai.' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, portail, monde inconnu, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Tableau de bord Admin - Isekai' },
            { property: 'og:description', content: 'Gérez l\'administration de l\'isekai et surveillez les activités des aventuriers.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page -->

        <!-- En-tête de la page -->
        <DefaultHeader title="🌌 Administration Isekai 🌌" intro="Voici l'administration de l'isekai, gérez les aventuriers inscrits ici."/>

        <!-- Contenu principal -->
        <DashboardAdminContent/>

        <!-- Pied de page -->
        <DefaultFooter :showHomeButton="false" :showBackDashboardButton="true"/>

    </div>

</template>

<style scoped>

</style>
