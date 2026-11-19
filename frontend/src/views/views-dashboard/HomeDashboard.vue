<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page du tableau de bord utilisateur.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import DashboardContent from '@/views/page-contents/dashboard/DashboardContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Tableau de bord',
        meta: [
            // Metadonnées de la page du tableau de bord utilisateur.
            { name: 'description', content: 'Tableau de bord de l\'univers Isekai : consulter votre tableau de bord fantastique et découvrez l\'isekai.' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, tableau de bord, monde inconnu' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Tableau de bord - Isekai' },
            { property: 'og:description', content: 'Voici votre tableau de bord, gérez votre aventure ici.' },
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
            title="Tableau de bord Isekai"
            intro="Voici votre tableau de bord, gérez vos informations d'aventurier et accédez à votre aventure isekai."
        />

        <!-- Contenu principal -->
        <DashboardContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
        />

    </div>

</template>

<style scoped>

</style>
