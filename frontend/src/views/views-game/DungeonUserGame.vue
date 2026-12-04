<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe le composant qui constituent la structure et le contenu de la page de jeu d'un donjon actif.
    import DungeonUserGameContent from '@/views/page-contents/game/DungeonUserGameContent.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Jouer et combattez dans le donjon',
        meta: [
            // Metadonnées de la page de détail d'un donjon.
            { name: 'description', content: 'Jouer et combattez dans un des donjon de l’Isekai.' },
            { name: 'keywords', content: 'Isekai,  aventure, fantastique, donjon, jeu, combat' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Detail Donjon - Isekai' },
            { property: 'og:description', content: 'Jouer et combattez dans un des donjon de l’Isekai.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page de jeu d'un donjon (différent des autres pages (sans Header et Footer)) -->
    <div>

        <!-- Contenu principal -->
        <DungeonUserGameContent/>

    </div>

</template>

<style scoped>

</style>
