<script setup>

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    // Composants qui composent la page de détail d'un donjon actif du jeu.
    import DungeonDetailsUserContent from '@/views/page-contents/DungeonDetailsUserContent.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Détail du donjon',
        meta: [
            // Metadonnées de la page de détail d'un donjon.
            { name: 'description', content: 'Consultez les informations détaillées d’un donjon de l’Isekai.' },
            { name: 'keywords', content: 'Isekai,  aventure, fantastique, donjon, détail, jeu' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Detail Donjon - Isekai' },
            { property: 'og:description', content: 'Consultez les informations détaillées d’un donjon de l’Isekai.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div>

        <!-- Contenu principal -->
        <DungeonDetailsUserContent />

    </div>

</template>

<style scoped>

</style>
