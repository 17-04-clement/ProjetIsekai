<script setup>

    // imports des éléments de vue/vue-router
    import { computed, watch } from 'vue';
    import { useRoute } from 'vue-router';

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    import { useAdminMonsterDetails } from '@/composables/useAdminMonsterDetails.js';

    // Composants qui composent la page de gestion des butins d'un monstre.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import ManageMonsterLootsContent from '@/views/page-contents/ManageMonsterLootsContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    const route = useRoute();

    const { monster, loadMonster } = useAdminMonsterDetails();
    const returnToList = computed(() => route.query.returnTo === 'monster-list');
    const monsterListQuery = computed(() => {
        const query = { ...route.query };
        delete query.returnTo;
        return query;
    });

    const pageTitle = computed(() => monster.value?.name
        ? `Gestion des butins du monstre : ${monster.value.name}`
        : 'Gestion des butins du monstre');

    watch(
        () => route.params.id,
        (monsterId) => loadMonster(monsterId),
        { immediate: true }
    );

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: computed(() => `Portail Isekai - ${pageTitle.value}`),
        meta: [
            // Metadonnées de la page de gestion des butins d'un monstre.
            { name: 'description', content: 'Consultez et gérer les informations des butins du monstre de l\'Isekai.' },
            { name: 'keywords', content: 'Isekai, butins, détail, gestion, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: computed(() => `${pageTitle.value} - Isekai`) },
            { property: 'og:description', content: 'Consultez et gérer les informations des butins du monstre de l\'Isekai.' },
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
            intro="Consultez et gérer les informations des butins du monstre."
        />

        <!-- Contenu principal -->
        <ManageMonsterLootsContent />

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardMonsterList="returnToList"
            :showBackDashboardMonsterListQuery="monsterListQuery"
            :showBackDetailMonster="!returnToList"
            :backDetailMonsterId="route.params.id"
        />

    </div>

</template>

<style scoped>

</style>
