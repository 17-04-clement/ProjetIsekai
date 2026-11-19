<script setup>

    // Permet de définir et de gérer les métadonnées de la page (titre, description, balises, etc.).
    import { useHead } from '@vueuse/head';

    // Importe les composants qui constituent la structure et le contenu de la page de mise à jour du profil utilisateur.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import UpdateProfileContent from '@/views/page-contents/profile/UpdateProfileContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Modification du profil',
        meta: [
            // Metadonnées de la page de mise à jour du profil utilisateur.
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

        <!-- Le contenu de la page -->

        <!-- En-tête de la page -->
        <DefaultHeader
            title="Votre profil d'aventurier !"
            intro="Mettez à jour vos informations !"
        />

        <!-- Contenu principal -->
        <UpdateProfileContent/>

        <!-- Pied de page -->
        <DefaultFooter
            :showHomeButton="false"
            :showBackProfileButton="true"
        />

    </div>

</template>

<style scoped>

</style>
