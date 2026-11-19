<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Permet d'accéder aux informations de la route actuelle (chemin, paramètres et query), notamment pour gérer les redirections.
    import { useRoute } from 'vue-router';

    // Importe les composants qui constituent la structure et le contenu de la page d'ajout de monstres dans un donjon.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import AddDungeonMonsterContent from '@/views/page-contents/dungeons/AddDungeonMonsterContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: "Portail Isekai - Ajouter des monstres au donjon",
        meta: [
            // Metadonnées de la page d'ajout de monstres dans un donjon.
            { name: 'description', content: 'Ajouter des monstres à un donjon de l’Isekai.' },
            { name: 'keywords', content: 'Isekai, monstre, donjon, association, administration' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: `Ajouter des monstres au donjon - Isekai` },
            { property: 'og:description', content: 'Ajouter des monstres à un donjon de l’Isekai.' },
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
            title="Ajouter des monstres au donjon"
            intro="Choisissez un monstre à ajouter à ce donjon."
        />

        <!-- Contenu principal -->
        <AddDungeonMonsterContent/>

        <!-- Pied de page -->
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
