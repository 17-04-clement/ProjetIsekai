<script setup>

    import { useHead } from '@vueuse/head';

    import DefaultHeader from '@/components/DefaultHeader.vue';
    import UpdateProfileContent from '@/views/page-contents/UpdateProfileContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';

    useHead({
        title: 'Portail Isekai - Modification du profil',
        meta: [
            // Metadonnées de la page de mise à jour du mot de passe
            { name: 'description', content: 'Modifiez les informations de votre profil aventurier dans le portail Isekai.' },
            { name: 'keywords', content: 'Isekai, profil, modification, aventurier' },
            // Métadonnées Open Graph pour les réseaux sociaux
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

        <DefaultHeader title="🎉 Votre profil d'aventurier ! 🎉" intro="Mettre à jour vos informations !"/>

        <UpdateProfileContent/>

        <DefaultFooter :showHomeButton="false" :showBackProfileButton="true"/>

    </div>

</template>

<style scoped>

</style>
