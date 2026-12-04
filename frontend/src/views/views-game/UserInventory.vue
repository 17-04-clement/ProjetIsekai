<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe le composant qui constituent la structure et le contenu de la page d'inventaire de l'utilisateur de l'Isekai.
    import UserInventoryContent from '@/views/page-contents/game/UserInventoryContent.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - User Inventory',
        meta: [
            // Metadonnées de la page d'inventaire de l'utilisateur de l'Isekai.
            { name: 'description', content: 'Consultez et gérer votre inventaire du jeu !' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, inventaire, gestion' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'User Inventory - Isekai' },
            { property: 'og:description', content: 'Consultez et gérer votre inventaire du jeu !' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page home du jeu de l'Isekai (différent des autres pages (sans Header et Footer)) -->
    <div>

        <!-- Contenu principal -->
        <UserInventoryContent/>

    </div>

</template>

<style scoped>

</style>
