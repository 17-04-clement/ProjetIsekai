<script setup>

import { useRouter } from 'vue-router';
import { useHead } from '@vueuse/head';

const router = useRouter();

useHead({
    title: 'À propos',
    meta: [
        {
            name: 'description',
            content: 'Ceci est la page à propos de mon projet Vue.js'
        }
    ]
});

function goToAbout() {
    router.push('/');
}

</script>

<template>

    <div class="title">
        <h1>À propos</h1>
    </div>

    <div class="buttonDiv">
        <button @click="goToAbout">Aller à la page "Accueil"</button>
    </div>
   
</template>

<style scoped>

h1 {
    font-size: 40px;
    color: blue;
}

.buttonDiv {
    margin-top: 20px;
    border-radius: 10%;
}

</style>