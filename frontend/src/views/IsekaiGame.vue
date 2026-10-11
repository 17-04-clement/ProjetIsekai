<script setup>

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    // Composants qui composent la page d'accueil.
    import IsekaiGameContent from '@/views/page-contents/IsekaiGameContent.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Une nouvelle vie',
        meta: [
            // Metadonnées de la page d'accueil.
            { name: 'description', content: 'Portail vers un univers Isekai : commencez votre aventure fantastique et découvrez des mondes inconnus.' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, portail, monde inconnu' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Une nouvelle vie - Isekai' },
            { property: 'og:description', content: 'Entrez dans un nouveau monde fantastique rempli d\'aventures et de mystères. Découvrez notre portail vers l\'univers Isekai et commencez votre voyage dès aujourd\'hui !' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Contenu principal de la page de jeu (différent des autres pages (sans Header et Footer)) -->
    <div>

        <!-- Contenu principal -->
        <IsekaiGameContent/>

    </div>

</template>

<style scoped>


</style>
