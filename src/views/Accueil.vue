<script setup>

import { useRouter } from 'vue-router';
import { useHead } from '@vueuse/head';

const router = useRouter();

useHead({
    title: 'Accueil',
    meta: [
        {
            name: 'description',
            content: 'Ceci est la page d\'accueil de mon projet Vue.js'
        }
    ]
});

function goToAbout() {
    router.push('/about');
}

</script>

<template>

    <div class="title">
        <h1>L'Accueil</h1>
    </div>

    <div class="buttonDiv">
        <button @click="goToAbout">Aller à la page "A propos"</button>
    </div>
    
</template>

<style scoped>

h1 {
    font-size: 40px;
    color: red;
}

.buttonDiv {
    margin-top: 20px;
}

</style>