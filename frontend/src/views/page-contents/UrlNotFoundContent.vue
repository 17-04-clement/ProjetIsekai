<script setup>

</script>

<template>

    <!-- Contenu principal de la page d'url non trouvé -->
    <main class="not-found-page">

        <div class="not-found-content">
            
            <h1 class="not-found-code">Erreur 404 - URL non trouvé</h1>

            <p class="not-found-message">Vous vous êtes perdu dans l'univers Isekai. Retrouvez votre chemin pour continuer votre aventure !!!</p>

        </div>

    </main>

</template>

<style scoped>

    .not-found-content {
        margin: 20px;
        padding: 20px;
        background: url(/images/bois-fond.jpg) no-repeat center center;
        background-size: cover;
        border: 10px solid #616468;
        border-radius: 20px;
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 12px;
        text-align: center;
        align-items: center;
    }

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
        background: #ffffff;
        border: 2px solid;
        border-radius: 10px;
        margin: 0;
        font-size: 2rem;
        font-weight: bold;
        color: #5a0bec;
    }

    .not-found-message {
        margin: 20px;
        padding: 20px;
        font-size: 1.5rem;
        color: #ffffff;
    }

    @media (max-width: 640px) {

        .not-found-code {
            font-size: large;
        }

        .not-found-message {
            font-size: large;
        }

    }

</style>
