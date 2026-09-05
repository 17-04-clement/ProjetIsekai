<script setup>

import { useRouter } from 'vue-router';

const router = useRouter();

function returnHome() {
    router.push('/');
}

</script>

<template>

    <main class="not-found-page">

        <p class="not-found-code">Erreur 404</p>

        <h1>URL non trouvé</h1>

        <p>Vous vous êtes perdu dans l'univers Isekai. Retrouvez votre chemin pour continuer votre aventure !!!</p>

        <button type="button" @click="returnHome">Retour à l'accueil</button>

    </main>

</template>

<style scoped>

.not-found-page {
    min-height: 50vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    text-align: center;
}

.not-found-code {
    margin: 0;
    font-size: 4rem;
    font-weight: bold;
    color: #7b3af5;
}

button {
    margin-top: 16px;
    padding: 10px 20px;
    border: none;
    border-radius: 8px;
    background: linear-gradient(90deg, #f73434, #7b3af5);
    color: white;
    cursor: pointer;
    font-size: 16px;
}

</style>