<script setup>
    
    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page d'oublie du mot de passe.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import ForgotPasswordContent from '@/views/page-contents/passwords/ForgotPasswordContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Oublie du mot de passe',
        meta: [
            // Metadonnées de la page d'oublie du mot de passe.
            { name: 'description', content: 'Rentrez votre email pour recevoir un lien pour modifier votre mot de passe et continuer votre aventure Isekai !' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, email, mot de passe oublié, monde inconnu' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Oublie du mot de passe - Isekai' },
            { property: 'og:description', content: 'Rentrez votre email pour recevoir un lien pour modifier votre mot de passe et continuer votre aventure Isekai !' },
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
            title="Mot de passe oublié"
            intro="Rentrez votre adresse magique pour recevoir un lien de réinitialisation pour faire un nouveau mot de passe."
        />

        <!-- Contenu principal -->
        <ForgotPasswordContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :show-login-button="true"
        />

    </div>

</template>

<style scoped>

</style>
