<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page de connexion de l'Isekai.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import LoginContent from '@/views/page-contents/auth/LoginContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Connexion',
        meta: [
            // Metadonnées de la page de connexion de l'Isekai.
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

        <!-- Le contenu de la page -->

        <!-- En-tête de la page -->
        <DefaultHeader
            title="Portail de connexion"
            intro="Connectez-vous pour accéder à votre univers fantastique."
        />
        
        <!-- Contenu principal -->
        <LoginContent/>

        <!-- Pied de page -->
        <DefaultFooter/>

    </div>

</template>

<style scoped>

</style>
