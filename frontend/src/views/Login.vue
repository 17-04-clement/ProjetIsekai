<script setup>

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    // Composants qui composent la page de connexion.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import LoginContent from '@/views/page-contents/LoginContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Connexion',
        meta: [
            // Metadonnées de la page de connexion.
            { name: 'description', content: 'Connectez-vous à votre compte Isekai pour accéder à votre univers fantastique.' },
            { name: 'keywords', content: 'Isekai, connexion, compte, formulaire, héros, aventure, magie' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Connexion - Isekai' },
            { property: 'og:description', content: 'Connectez-vous à votre compte Isekai et continuez votre aventure.' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page (header, main, footer) -->

        <!-- En-tête de la page -->
        <DefaultHeader title="🌌 Portail de connexion 🌌" intro="Connectez-vous pour accéder à votre univers fantastique."/>
        
        <!-- Contenu principal -->
        <LoginContent />

        <!-- Pied de page -->
        <DefaultFooter />

    </div>

</template>

<style scoped>

</style>
