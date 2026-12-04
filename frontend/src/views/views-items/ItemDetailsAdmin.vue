<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Permet d'accéder aux informations de la route actuelle (chemin, paramètres et query), notamment pour gérer les redirections.
    import { useRoute } from 'vue-router';

    // Importe les composants qui constituent la structure et le contenu de la page de détail d'un objet en mode administrateur.
    import DefaultFooter from '@/components/DefaultFooter.vue';
    import ItemDetailsAdminContent from '@/views/page-contents/items/ItemDetailsAdminContent.vue';
    import DefaultHeader from '@/components/DefaultHeader.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Détail de l\'objet',
        meta: [
            // Metadonnées de la page de détail d'un objet en mode administrateur..
            { name: 'description', content: 'Consultez les informations détaillées d’un objet de l’Isekai.' },
            { name: 'keywords', content: 'Isekai, item, objet, détail, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Détail d\'un objet - Isekai' },
            { property: 'og:description', content: 'Consultez les informations détaillées d’un objet de l’Isekai.' },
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
            title="Détail du l'objet"
            intro="Consultez les informations de cet objet de l’Isekai."
        />

        <!-- Contenu principal -->
        <ItemDetailsAdminContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardItemList="true"
            :showBackDashboardItemListQuery="route.query"
        />

    </div>

</template>

<style scoped>

</style>
