<script setup>

    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    // Composants qui composent la page de mise à jour du profil utilisateur.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import UpdateProfileContent from '@/views/page-contents/UpdateProfileContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Modification du profil',
        meta: [
            // Metadonnées de la page de mise à jour du profile utilisateur.
            { name: 'description', content: 'Modifiez les informations de votre profil aventurier dans le portail Isekai.' },
            { name: 'keywords', content: 'Isekai, profil, modification, aventurier' },
            // Métadonnées Open Graph pour les réseaux sociaux.
            { property: 'og:title', content: 'Modification du profil - Portail Isekai' },
            { property: 'og:description', content: 'Modifiez les informations de votre profil aventurier.' },
            { property: 'og:image', content: '../images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page (header, main, footer) -->

        <!-- En-tête de la page -->
        <DefaultHeader title="🎉 Votre profil d'aventurier ! 🎉" intro="Mettre à jour vos informations !"/>

        <!-- Contenu principal -->
        <UpdateProfileContent/>

        <!-- Pied de page -->
        <DefaultFooter :showHomeButton="false" :showBackProfileButton="true"/>

    </div>

</template>

<style scoped>

</style>
