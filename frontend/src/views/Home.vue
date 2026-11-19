<script setup>
    
    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page d'acceuil.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import HomeContent from '@/views/page-contents/HomeContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Accueil',
        meta: [
            // Metadonnées de la page d'accueil.
            { name: 'description', content: 'Portail vers un univers Isekai : commencez votre aventure fantastique et découvrez des mondes inconnus.' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, portail, monde inconnu' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Accueil - Isekai' },
            { property: 'og:description', content: 'Entrez dans un nouveau monde fantastique rempli d\'aventures et de mystères. Découvrez notre portail vers l\'univers Isekai et commencez votre voyage dès aujourd\'hui !' },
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
            title="🌌 Portail de l'Isekai 🌌"
            intro="Entrez dans un nouveau monde... si vous osez."
        />

        <!-- Contenu principal -->
        <HomeContent/>

        <!-- Pied de page -->
        <DefaultFooter :showHomeButton="false"/>

    </div>
    
</template>

<style scoped>

</style>
