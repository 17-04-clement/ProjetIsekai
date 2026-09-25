<script setup>

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    // Composants qui composent la page de l'url non trouvée.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import UrlNotFoundContent from '@/views/page-contents/UrlNotFoundContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - URL non trouvé',
        meta: [
            // Metadonnées de la page de l'url non trouvée.
            { name: 'description', content: 'Vous êtes perdu dans l\'univers Isekai, retrouvez votre chemin !' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, monde inconnu, perdu' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'URL non trouvé - Portail Isekai' },
            { property: 'og:description', content: 'La page que vous recherchez n\'existe pas dans l\'univers Isekai.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page (header, main, footer) -->

        <!-- En-tête de la page -->
        <DefaultHeader title="🌌 Portail Isekai 🌌" intro="Vous êtes perdu dans l'univers Isekai, retrouvez votre chemin !"/>

        <!-- Contenu principal -->
        <UrlNotFoundContent/>

        <!-- Pied de page -->
        <DefaultFooter :showHomeButton="false" :showNotFoundReturnButton="true"/>

    </div>

</template>

<style scoped>

</style>
