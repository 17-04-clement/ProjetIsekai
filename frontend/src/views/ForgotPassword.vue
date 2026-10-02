<script setup>
    
    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    // Composants qui composent la page d'oublie du mot de passe.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import ForgotPasswordContent from '@/views/page-contents/ForgotPasswordContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Oublie du mot de passe',
        meta: [
            // Metadonnées de la page d'accueil.
            { name: 'description', content: 'Portail vers un univers Isekai : commencez votre aventure fantastique et découvrez des mondes inconnus.' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, univers parallèle, portail, monde inconnu' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Accueil - Isekai' },
            { property: 'og:description', content: 'Entrez dans un nouveau monde fantastique rempli d\'aventures et de mystères. Découvrez notre portail vers l\'univers Isekai et commencez votre voyage dès aujourd\'hui !' },
            { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page -->

        <!-- En-tête de la page -->
        <DefaultHeader title="🌌 Mot de passe oublié 🌌" intro="Rentrez votre adresse magique pour recevoir un lien de réinitialisation pour faire un nouveau mot de passe."/>

        <!-- Contenu principal -->
        <ForgotPasswordContent/>

        <!-- Pied de page -->
        <DefaultFooter :showHomeButton="false" :show-login-button="true"/>

    </div>

</template>

<style scoped>

</style>
