<script setup>
    
    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page du tableau de bord utilisateur en mode administrateur.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import DashboardAdminContent from '@/views/page-contents/dashboard/DashboardAdminContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Tableau de bord admin',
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
        <DefaultHeader
            title="Administration Isekai"
            intro="Voici l'administration de l'isekai, gérez les aventuriers inscrits ici."
        />

        <!-- Contenu principal -->
        <DashboardAdminContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardButton="true"
        />

    </div>

</template>

<style scoped>

</style>
