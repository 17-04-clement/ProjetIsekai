<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe le composant qui constituent la structure et le contenu de la page de la liste des monstres pour les aventuriers.
    import MonsterDetailsUserContent from '@/views/page-contents/game/MonsterDetailsUserContent.vue';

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

    <!-- Page d'un détail d'un monstre du bestiare (différent des autres pages (sans Header et Footer)) -->
    <div>

        <!-- Contenu principal -->
        <MonsterDetailsUserContent/>
        
    </div>
    
</template>

<style scoped>

</style>
