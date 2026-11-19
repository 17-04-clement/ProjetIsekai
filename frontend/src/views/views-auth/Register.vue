<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';
    
    // Importe les composants qui constituent la structure et le contenu de la page d'inscription de l'Isekai.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import RegisterContent from '@/views/page-contents/auth/RegisterContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Inscription',
        meta: [
            // Metadonnées de la page d'inscription de l'Isekai.
            { name: 'description', content: 'Formulaire d\'inscription pour rejoindre l\'Isekai, un monde parallèle d\'aventure et de magie. Remplissez le formulaire pour devenir un héros !' },
            { name: 'keywords', content: 'Isekai, inscription, formulaire, héros, aventure, magie' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Inscription - Isekai' },
            { property: 'og:description', content: 'Entrez dans un nouveau monde fantastique rempli d\'aventure et de magie.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>
    
    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page -->

        <!-- En-tête de la page -->
        <DefaultHeader
            title="Portail d'inscription"
            intro="Bienvenue, futur héros !"
        />

        <!-- Contenu principal -->
        <RegisterContent/>

        <!-- Pied de page -->
        <DefaultFooter/>

    </div>

</template>

<style scoped>

</style>
