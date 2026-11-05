<script setup>

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';
    import { useRoute } from 'vue-router';

    // Composants qui composent la page d'un détail d'un monstre du jeu pour l'administration.
    import DefaultFooter from '@/components/DefaultFooter.vue';
    import MonsterDetailsAdminContent from '@/views/page-contents/MonsterDetailsAdminContent.vue';
    import DefaultHeader from '@/components/DefaultHeader.vue';

    const route = useRoute();

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Détail du monstre',
        meta: [
            // Metadonnées de la page de détail du monstre.
            { name: 'description', content: 'Consultez les informations détaillées d’un monstre de l’Isekai.' },
            { name: 'keywords', content: 'Isekai, monstre, détail, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Détail du monstre - Isekai' },
            { property: 'og:description', content: 'Consultez les informations détaillées d’un monstre de l’Isekai.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page -->

        <!-- En-tête de la page -->
        <DefaultHeader title="Détail du monstre" intro="Consultez les informations de ce monstre de l’Isekai."/>

        <!-- Contenu principal -->
        <MonsterDetailsAdminContent />

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardMonsterList="true"
            :showBackDashboardMonsterListQuery="route.query"
        />

    </div>

</template>

<style scoped>

</style>
