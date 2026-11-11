<script setup>

    // imports des éléments de vue/vue-router
    import { computed, watch } from 'vue';
    import { useRoute } from 'vue-router';

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    import { useAdminDungeonDetails } from '@/composables/useAdminDungeonDetails.js';

    // Composants qui composent la page de gestion des monstres d'un donjon.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import ManageDungeonMonstersContent from '@/views/page-contents/ManageDungeonMonstersContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    const route = useRoute();

    const { dungeon, loadDungeon } = useAdminDungeonDetails();
    const returnToList = computed(() => route.query.returnTo === 'dungeon-list');
    const dungeonListQuery = computed(() => {
        const query = { ...route.query };
        delete query.returnTo;
        return query;
    });
    
    const pageTitle = computed(() => dungeon.value?.name
        ? `Gestion des monstres du donjon : ${dungeon.value.name}`
        : 'Gestion des monstres du donjon');

    watch(
        () => route.params.id,
        (dungeonId) => loadDungeon(dungeonId),
        { immediate: true }
    );

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: computed(() => `Portail Isekai - ${pageTitle.value}`),
        meta: [
            // Metadonnées de la page de gestion des monstres d'un donjon.
            { name: 'description', content: 'Consultez et gérer les informations des monstre du donjon de l\'Isekai.' },
            { name: 'keywords', content: 'Isekai, monstre, détail, gestion, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: computed(() => `${pageTitle.value} - Isekai`) },
            { property: 'og:description', content: 'Consultez et gérer les informations des monstre du donjon de l\'Isekai.' },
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
            :title="pageTitle"
            intro="Consultez et gérer les informations des monstre du donjon."
        />

        <!-- Contenu principal -->
        <ManageDungeonMonstersContent />

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardDungeonList="returnToList"
            :backDashboardDungeonListQuery="dungeonListQuery"
            :showBackDetailDungeon="!returnToList"
            :backDetailDungeonId="route.params.id"
        />

    </div>

</template>

<style scoped>

</style>
