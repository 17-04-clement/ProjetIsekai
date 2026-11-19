<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Permet d'accéder aux informations de la route actuelle (chemin, paramètres et query), notamment pour gérer les redirections.
    import { useRoute } from 'vue-router';

    // Importe les composants qui constituent la structure et le contenu de la page de détail d'un utilisateur.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import AddMonsterLootContent from '@/views/page-contents/monsters/AddMonsterLootContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: "Portail Isekai - Ajout des butins à un monstre",
        meta: [
            // Metadonnées de la page d'ajout de butins d'un monstre.
            { name: 'description', content: 'Ajouter des butins à un monstre de l’Isekai.' },
            { name: 'keywords', content: 'Isekai, monstre, butin, association, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: "Ajouter des butins à un monstre - Isekai" },
            { property: 'og:description', content: 'Ajouter des butins à un monstre de l’Isekai.' },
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
            title="Ajouter des butins à un monstre"
            intro="Choisissez les butins que ce monstre pourra laisser tomber."
        />

        <!-- Contenu principal -->
        <AddMonsterLootContent/>

        <!-- Pied de page -->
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
