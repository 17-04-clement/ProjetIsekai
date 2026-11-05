<script setup>

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    // Composants qui composent la page de la liste des monstres pour les aventuriers.
    import MonsterDetailsUserContent from '@/views/page-contents/MonsterDetailsUserContent.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Liste des monstres de l\'Isekai',
        meta: [
            // Metadonnées de la page de la liste des monstres.
            { name: 'description', content: 'Consultez la fiche d’une créature de l’Isekai.' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, liste des monstres, aventuriers' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Liste des monstres - Isekai' },
            { property: 'og:description', content: 'Liste des monstres du jeu : voir les monstres du jeu isekai.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Contenu principal de la page de jeu (différent des autres pages (sans Header et Footer)) -->
    <div>

        <!-- Contenu principal -->
        <MonsterDetailsUserContent />
        
    </div>
    
</template>

<style scoped>

</style>
