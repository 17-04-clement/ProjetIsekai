<script setup>
    
    import { useHead } from '@vueuse/head';
    
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import ProfileContent from '@/views/page-contents/ProfileContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';
    
    useHead({
        title: 'Portail Isekai - Profil',
        meta: [
            // Metadonnées de la page de profil
            { name: 'description', content: 'Profile de l\'aventurier ! un monde parallèle d\'aventure et de magie vous attend. Découvrez votre carte de guilde personnalisée avec vos informations de héros !' },
            { name: 'keywords', content: 'Isekai, profile, carte, héros, magie, aventures, statistiques, personnalisation' },
            // Métadonnées Open Graph pour les réseaux sociaux
            { property: 'og:title', content: 'Profil - Portail Isekai' },
            { property: 'og:description', content: 'Découvrez votre profil et vos aventures dans le monde fantastique de l\'Isekai.' },
            { property: 'og:image', content: '../images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page (header, main, footer) -->

        <DefaultHeader title="🎉 Votre profil d'aventurier ! 🎉" intro="Voici votre carte de guilde avec vos informations :"/>

        <ProfileContent/>

        <DefaultFooter :showHomeButton="false" :showBackDashboardButton="true"/>

    </div>

</template>

<style scoped>

</style>
