<script setup>

defineProps({
  showHomeButton: {
    type: Boolean,
    default: true,
  },
});

</script>

<template>

    <!-- Pied de page par défaut -->
    <footer>

        <!-- Bouton retour, visible uniquement quand showHomeButton est vrai -->
        <div v-if="showHomeButton">
            <router-link to="/" class="btn-retour">🏠 Retour à l'accueil</router-link>
        </div>

        <slot />

        <p>&copy; 2025 Isekai Portal - Tous droits réservés - Auteur Magniez Clément</p>

    </footer>

</template>

<style scoped>

.btn-retour{
    margin: 15px 10px 30px 10px;
    background-color: #005dff;
}

</style>