<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Permet d'accéder aux informations de la route actuelle (chemin, paramètres et query), notamment pour gérer les redirections.
    import { useRoute } from 'vue-router';

    // Importe les composants qui constituent la structure et le contenu de la page d'un détail d'un monstre du jeu pour l'administration.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import MonsterDetailsAdminContent from '@/views/page-contents/monsters/MonsterDetailsAdminContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Détail du monstre Admin',
        meta: [
            // Metadonnées de la page de détail du monstre.
            { name: 'description', content: 'Consultez les informations détaillées d’un monstre de l’Isekai en mode administritateur.' },
            { name: 'keywords', content: 'Isekai, monstre, détail, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Détail du monstre - Isekai' },
            { property: 'og:description', content: 'Consultez les informations détaillées d’un monstre de l’Isekai en mode administritateur.' },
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
            title="Détail du monstre"
            intro="Consultez les informations de ce monstre de l’Isekai."
        />

        <!-- Contenu principal -->
        <MonsterDetailsAdminContent/>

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
