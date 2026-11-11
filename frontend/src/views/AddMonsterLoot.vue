<script setup>

    // imports des éléments de vue/vue-router
    import { computed, watch } from 'vue';
    import { useRoute } from 'vue-router';

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    import { useAdminMonsterDetails } from '@/composables/useAdminMonsterDetails.js';

    // Composants qui composent la page d'ajout de butins d'un monstre.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import AddMonsterLootContent from '@/views/page-contents/AddMonsterLootContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    const route = useRoute();

    const { monster, loading: monsterLoading, error: monsterError, loadMonster } = useAdminMonsterDetails();

    const pageTitle = computed(() => monster.value?.name
        ? `Ajouter un butin au monstre : ${monster.value.name}`
        : 'Ajouter un butin au monstre');

    watch(
        () => route.params.id,
        (monsterId) => loadMonster(monsterId),
        { immediate: true }
    );

    useHead({
        title: computed(() => `Portail Isekai - ${pageTitle.value}`),
        meta: [
            { name: 'description', content: 'Associez des butins à un monstre de l’Isekai.' },
            { name: 'keywords', content: 'Isekai, monstre, butin, association, administration' },
            { property: 'og:title', content: computed(() => `${pageTitle.value} - Isekai`) },
            { property: 'og:description', content: 'Associez des butins à un monstre de l’Isekai.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <div class="page-wrapper">

        <DefaultHeader
            :title="pageTitle"
            intro="Choisissez les butins que ce monstre pourra laisser tomber."
        />

        <AddMonsterLootContent
            :monster="monster"
            :monster-loading="monsterLoading"
            :monster-error="monsterError"
            @retry="loadMonster(route.params.id)"
        />

        <DefaultFooter
            :showHomeButton="false"
            :showBackManageMonsterLoots="true"
            :backManageMonsterLootsId="route.params.id"
            :backManageMonsterLootsQuery="route.query"
        />

    </div>

</template>

<style scoped>

</style>
