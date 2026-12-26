<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page à propos du site.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import AboutContent from './page-contents/AboutContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - À propos du site ',
        meta: [
            // Metadonnées de la page à propos du site.
            { name: 'description', content: 'Page à propos du site : Lisez les informations du site Isekai pour en savoir plus !' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, portail, monde inconnu' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'À propos du site - Isekai' },
            { property: 'og:description', content: 'Page à propos du site : Lisez les informations du site Isekai pour en savoir plus !' },
            { property: 'og:image', content: '/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page -->

        <!-- En-tête de la page -->
        <DefaultHeader
            title="🌌 Page à propos du site de l'Isekai 🌌"
            intro="Lisez pour en savoir plus sur ce nouveau monde... si vous osez."
        />

        <!-- Contenu principal -->
        <AboutContent/>

        <!-- Pied de page -->
        <DefaultFooter/>

    </div>

</template>

<style scoped>

</style>
