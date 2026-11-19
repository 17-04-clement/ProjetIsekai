<script setup>
    
    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page d'oublie du mot de passe.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import ResetPasswordContent from '@/views/page-contents/passwords/ResetPasswordContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Modification du mot de passe oublié',
        meta: [
            // Metadonnées de la page de modification du mot de passe oublié de l'utilisateur.
            { name: 'description', content: 'Remplissez ce formulaire avec votre nouveau mot de passe et confirmation du mot de passe pour continuer votre aventure Isekai !' },
            { name: 'keywords', content: 'Isekai, aventure, fantastique, monde inconnu, modification, mot de passe oublié' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Modification du mot de passe oublié - Isekai' },
            { property: 'og:description', content: 'Remplissez ce formulaire avec votre nouveau mot de passe et confirmation du mot de passe pour continuer votre aventure Isekai !' },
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
            title="Réinitialisation du mot de passe"
            intro="Rentrez un nouveau mot de passe pour vous connecter à votre compte et continuer l'aventure !!!"
        />

        <!-- Contenu principal -->
        <ResetPasswordContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showLoginButton="true"
        />

    </div>

</template>

<style scoped>

</style>
