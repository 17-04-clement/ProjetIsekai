<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe le composant qui constituent la structure et le contenu de la page home du jeu de l'Isekai.
    import IsekaiGameContent from '@/views/page-contents/game/IsekaiGameContent.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Home Game',
        meta: [
            // Metadonnées de la page home du jeu de l'Isekai..
            { name: 'description', content: 'Commencez l\'Introduction du jeu et arriver sur la page home du jeu avec la liste des donjons cliquable pour ces détails et également le bestiare des monstres !.' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, portail, monde inconnu' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Home Game - Isekai' },
            { property: 'og:description', content: 'Commencez l\'Introduction du jeu et arriver sur la page home du jeu avec la liste des donjons cliquable pour ces détails et également le bestiare des monstres !.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page home du jeu de l'Isekai (différent des autres pages (sans Header et Footer)) -->
    <div>

        <!-- Contenu principal -->
        <IsekaiGameContent/>

    </div>

</template>

<style scoped>

</style>
