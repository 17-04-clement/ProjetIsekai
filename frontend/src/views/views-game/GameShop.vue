<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe le composant qui constituent la structure et le contenu de la page du magasin du jeu.
    import GameShopInventoryContent from '@/views/page-contents/game/GameShopInventoryContent.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Magasin du jeu',
        meta: [
            // Metadonnées de la page du magasin du jeu.
            { name: 'description', content: 'Découvrez le magasin de l’Isekai.' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, magasin, achat, monde inconnu' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Magasin du jeu - Isekai' },
            { property: 'og:description', content: 'Regarder ou acheter les items du jeu dans le magasin l\'Isekai. Découvrez leur utilisation et leur prix d\'achat.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page du magasin du jeu (différent des autres pages (sans Header et Footer)) -->
    <div>

        <!-- Contenu principal -->
        <GameShopInventoryContent/>

    </div>

</template>

<style scoped>

</style>
