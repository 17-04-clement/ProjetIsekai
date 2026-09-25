<script setup>
    
    // Outil utilisé pour définir les informations de la page.
    import { useHead } from '@vueuse/head';

    // Composants qui composent la page de connexion.
    import DefaultHeader from '@/components/DefaultHeader.vue';
    import ProfileContent from '@/views/page-contents/ProfileContent.vue';
    import DefaultFooter from '@/components/DefaultFooter.vue';
    
    // Définit le titre et les métadonnées visibles par les moteurs de recherche.
    useHead({
        title: 'Portail Isekai - Profil',
        meta: [
            // Metadonnées de la page de profil
            { name: 'description', content: 'Profil de l\'aventurier ! un monde parallèle d\'aventure et de magie vous attend. Découvrez votre carte de guilde personnalisée avec vos informations de héros !' },
            { name: 'keywords', content: 'Isekai, profile, carte, héros, magie, aventures, statistiques, personnalisation' },
            // Métadonnées Open Graph pour les réseaux sociaux
            { property: 'og:title', content: 'Profil - Isekai' },
            { property: 'og:description', content: 'Découvrez votre profil et vos aventures dans le monde fantastique de l\'Isekai.' },
            { property: 'og:image', content: '../images/PaysageIsekai_2.jpg' }
        ]
    });

</script>

<template>

    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page -->

        <!-- En-tête de la page -->
        <DefaultHeader title="🎉 Votre profil d'aventurier ! 🎉" intro="Voici votre carte de guilde avec vos informations :"/>

        <!-- Contenu principal -->
        <ProfileContent/>

        <!-- Pied de page -->
        <DefaultFooter :showHomeButton="false" :showBackDashboardButton="true"/>

    </div>

</template>

<style scoped>

</style>
