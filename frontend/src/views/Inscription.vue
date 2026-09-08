<script setup>

import HeaderDefault from '@/components/DefaultHeader.vue';
import MainInscription from '@/components/MainInscription.vue';
import DefaultFooter from '@/components/DefaultFooter.vue';

import { useHead } from '@vueuse/head';

useHead({
    title: 'Portail Isekai - Inscription',
    meta: [
        // Metadonnées de la page d'inscription
        { name: 'description', content: 'Formulaire d\'inscription pour rejoindre l\'Isekai, un monde parallèle d\'aventure et de magie. Remplissez le formulaire pour devenir un héros !' },
        { name: 'keywords', content: 'Isekai, inscription, formulaire, héros, aventure, magie' },
        // Métadonnées Open Graph pour les réseaux sociaux
        { property: 'og:title', content: 'Inscription - Portail Isekai' },
        { property: 'og:description', content: 'Entrez dans un nouveau monde fantastique rempli d\'aventure et de magie.' },
        { property: 'og:image', content: '../public/images/PaysageIsekai_2.jpg' }
    ]
});

</script>

<template>
    
    <!-- Page wrapper -->
    <div class="page-wrapper">

        <!-- Le contenu de la page (header, main, footer) -->

        <HeaderDefault title="🌌 Portail d'inscription 🌌" intro="Bienvenue, futur héros !">

            <div class="intro-form-text">

                <p class="intro-text">Ce formulaire est une étape cruciale pour rejoindre l’Isekai. Assurez-vous de fournir les informations suivantes demandées pour avoir la chance de vivre cette aventure épique !</p>

                <p class="intro-text">⚠️ N'oubliez pas de garder votre mot de passe en sécurité car il est nécessaire pour accéder à votre compte et le modifier ! ⚠️</p>
                
                <p class="intro-text">Merci de votre (future) bravoure !</p>

            </div>

        </HeaderDefault>

        <MainInscription />

        <DefaultFooter />

    </div>

</template>

<style scoped>

.intro-text {
    margin: 5px;
    padding: 5px;
}

.intro-form-text {
    width: 80%; /* Pour laisser de la place autour */
    margin-left: auto;
    margin-right: auto;
    background-size: cover;
    border: 10px solid #616468;
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 12px;
    text-align: center;
    align-items: center;
}

</style>