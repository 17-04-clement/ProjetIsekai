<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Permet d'accéder aux informations de la route actuelle (chemin, paramètres et query), notamment pour gérer les redirections.
    import { useRoute } from 'vue-router';

    // Importe les composants qui constituent la structure et le contenu de la page de gestion des butins d'un monstre.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import ManageMonsterLootsContent from '@/views/page-contents/monsters/ManageMonsterLootsContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: "Portail Isekai - Gestion des butins du monstre",
        meta: [
            // Metadonnées de la page de gestion des butins d'un monstre.
            { name: 'description', content: 'Consultez et gérer les informations des butins du monstre de l\'Isekai.' },
            { name: 'keywords', content: 'Isekai, butins, détail, gestion, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: "Gestion des butins du monstre - Isekai" },
            { property: 'og:description', content: 'Consultez et gérer les informations des butins du monstre de l\'Isekai.' },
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
            title="Gestion des butins du monstre"
            intro="Consultez et gérer les informations des butins du monstre."
        />

        <!-- Contenu principal -->
        <ManageMonsterLootsContent/>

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
