<script setup>

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    // Composants qui composent la page du bestiaire (liste des monstres pour les aventuriers).
    import BestiaryContent from '@/views/page-contents/BestiaryContent.vue';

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

    <!-- Contenu principal de la page du bestiaire (différent des autres pages (sans Header et Footer)) -->
    <div>

        <!-- Contenu principal -->
        <BestiaryContent />

    </div>

</template>

<style scoped>

</style>
