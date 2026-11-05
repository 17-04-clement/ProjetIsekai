<script setup>

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';
    import { useRoute } from 'vue-router';

    // Composants qui composent la page de la liste des butins des monstres du jeu admin.
    import DefaultFooter from '@/components/DefaultFooter.vue';
    import LootDetailsAdminContent from '@/views/page-contents/LootDetailsAdminContent.vue';
    import DefaultHeader from '@/components/DefaultHeader.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    const route = useRoute();

    useHead({
        title: 'Portail Isekai - Détail du loot',
        meta: [
            // Metadonnées de la page de la liste des butins.
            { name: 'description', content: 'Consultez les informations détaillées d’un loot de l’Isekai.' },
            { name: 'keywords', content: 'Isekai, loot, butin, détail, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Détail du loot - Isekai' },
            { property: 'og:description', content: 'Consultez les informations détaillées d’un loot de l’Isekai.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <div class="page-wrapper">
        <DefaultHeader
            title="Détail du loot"
            intro="Consultez les informations de ce loot de l’Isekai."
        />

        <LootDetailsAdminContent />

        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardLootList="true"
            :showBackDashboardLootListQuery="route.query"
        />
    </div>

</template>

<style scoped>

</style>
