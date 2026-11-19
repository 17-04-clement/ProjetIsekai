<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page de mise à jour du mot de passe du profil de l'utilisateur.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import UpdatePasswordContent from '@/views/page-contents/passwords/UpdatePasswordContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Modification du mot de passe du profil',
        meta: [
            // Metadonnées de la page de mise à jour du mot de passe du profil de l'utilisateur.
            { name: 'description', content: 'Modifiez le mot de passe de votre compte aventurier dans le portail Isekai.' },
            { name: 'keywords', content: 'Isekai, mot de passe, modification, aventurier' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Modification du mot de passe - Isekai' },
            { property: 'og:description', content: 'Modifiez le mot de passe de votre compte aventurier.' },
            { property: 'og:image', content: '../images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page -->

        <!-- En-tête de la page -->
        <DefaultHeader
            title="Sécurité de votre profil"
            intro="Modifiez votre mot de passe !"
        />

        <!-- Contenu principal -->
        <UpdatePasswordContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackProfileButton="true"
        />

    </div>

</template>

<style scoped>

</style>
