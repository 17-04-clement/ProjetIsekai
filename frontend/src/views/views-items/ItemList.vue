<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page de la liste des objets de l'Isekai.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import ItemListContent from '@/views/page-contents/items/ItemListContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Liste des objets de l\'Isekai',
        meta: [
            // Metadonnées de la page de la liste des objets.
            { name: 'description', content: 'Liste des objets du jeu : voir et gérer les objets de l\'Isekai.' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, liste des objets, gestion admin' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Liste des objets des monstres - Isekai' },
            { property: 'og:description', content: 'Liste des objets des monstres du jeu : voir et gérer les objets de l\'Isekai.' },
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
            title="Liste des objets de l'Isekai"
            intro="Voici la liste des objets inscrits dans l'Isekai :"
        />

        <!-- Contenu principal -->
        <ItemListContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackDashboardAdminButton="true"
        />

    </div>

</template>

<style scoped>

</style>
