<script setup>
    
    import { useHead } from '@vueuse/head';

    import DefaultHeader from '@/components/DefaultHeader.vue';
    import DashboardAdminContent from '@/views/page-contents/DashboardAdminContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    useHead({
        title: 'Portail Isekai - Tableau de bord Admin',
        meta: [
            // Metadonnées de la page du tableau de bord d'administration
            { name: 'description', content: 'Portail vers un univers Isekai : commencez votre aventure fantastique et découvrez des mondes inconnus.' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, portail, monde inconnu, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux
            { property: 'og:title', content: 'Accueil Admin- Portail Isekai' },
            { property: 'og:description', content: 'Gérez l\'administration de l\'isekai et surveillez les activités des aventuriers.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page (header, main, footer) -->

        <DefaultHeader title="🌌 Administration Isekai 🌌" intro="Voici l'administration de l'isekai, gérez les aventuriers inscrits ici."/>

        <DashboardAdminContent/>

        <DefaultFooter :showHomeButton="false" :showBackDashboardButton="true"/>

    </div>

</template>

<style scoped>

    .dasboard-title {
        text-align: center;
        margin-bottom: 20px;
    }

    .dashboard-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 20px;
    }

    .dashboard-text-intro {
        text-align: center;
    }

    .btn-container-actions {
        display: flex;
        gap: 10px;
    }

</style>
