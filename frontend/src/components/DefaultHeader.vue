<script setup>

    // Définition du/des propriété(s) reçue(s) par le composant
    defineProps({
        title: {
            type: String,
            default: '',
        },
        intro: {
            type: String,
            default: '',
        }
    });

</script>

<template>

    <!-- En-tête par défaut avec le titre des pages et petite phrase d'intro -->
    <header>

        <h1>{{ title }}</h1>

        <p v-if="intro" class="header-intro">{{ intro }}</p>

        <slot />
        
    </header>

</template>

<style scoped>

    .header-intro {
        margin: 10px;
        color:aliceblue;
        font-style: italic;
    }

    header {
        text-align: center;
    }

    @media (max-width: 640px) {

        .header-intro {
            font-size: 12px;
        }
        
    }

</style>
