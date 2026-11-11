<script setup>

    // imports des éléments de vue/vue-router
    import { computed, watch } from 'vue';
    import { useRoute } from 'vue-router';

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    import { useAdminDungeonDetails } from '@/composables/useAdminDungeonDetails.js';

    // Composants qui composent la page d'ajout de monstres dans un donjon.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import AddDungeonMonsterContent from '@/views/page-contents/AddDungeonMonsterContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    const route = useRoute();

    const { dungeon, loading: dungeonLoading, error: dungeonError, loadDungeon } = useAdminDungeonDetails();

    const pageTitle = computed(() => dungeon.value?.name
        ? `Ajouter un monstre au donjon : ${dungeon.value.name}`
        : 'Ajouter un monstre au donjon');

    watch(
        () => route.params.id,
        (dungeonId) => loadDungeon(dungeonId),
        { immediate: true }
    );

    useHead({
        title: computed(() => `Portail Isekai - ${pageTitle.value}`),
        meta: [
            { name: 'description', content: 'Associez un monstre à un donjon de l’Isekai.' },
            { name: 'keywords', content: 'Isekai, monstre, donjon, association, administration' },
            { property: 'og:title', content: computed(() => `${pageTitle.value} - Isekai`) },
            { property: 'og:description', content: 'Associez un monstre à un donjon de l’Isekai.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <div class="page-wrapper">

        <DefaultHeader
            :title="pageTitle"
            intro="Choisissez un monstre à ajouter à ce donjon."
        />

        <AddDungeonMonsterContent
            :dungeon="dungeon"
            :dungeon-loading="dungeonLoading"
            :dungeon-error="dungeonError"
            @retry="loadDungeon(route.params.id)"
        />

        <DefaultFooter
            :showHomeButton="false"
            :showBackManageDungeonMonsters="true"
            :backManageDungeonMonstersId="route.params.id"
            :backManageDungeonMonstersQuery="route.query"
        />

    </div>

</template>

<style scoped>

</style>
