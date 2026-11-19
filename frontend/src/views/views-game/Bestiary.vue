<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe le composant qui constituent la structure et le contenu de la page du bestiaire (liste des monstres pour les aventuriers connectés).
    import BestiaryContent from '@/views/page-contents/game/BestiaryContent.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Bestiaire',
        meta: [
            // Metadonnées de la page du bestiaire.
            { name: 'description', content: 'Découvrez les monstres rencontrés dans l’Isekai.' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, bestiaire, monde inconnu' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Bestiaire - Isekai' },
            { property: 'og:description', content: 'Renseignez-vous sur les monstres rencontrés dans l\'Isekai. Découvrez leur comportement, leurs faiblesses et leurs forces dans notre bestiaire détaillé.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page du bestiaire des monstres (différent des autres pages (sans Header et Footer)) -->
    <div>

        <!-- Contenu principal -->
        <BestiaryContent />

    </div>

</template>

<style scoped>

</style>
