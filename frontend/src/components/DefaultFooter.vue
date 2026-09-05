<script setup>

defineProps({
  showHomeButton: {
    type: Boolean,
    default: true,
  },
  showBackDashboardButton: {
    type: Boolean,
    default: false,
  },
  showBackProfileButton: {
    type: Boolean,
    default: false,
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

        <div v-if="showBackDashboardButton">
            <router-link to="/dashboard" class="btn-retour">🔙 Retour au tableau de bord</router-link>
        </div>

        <div v-if="showBackProfileButton">
            <router-link to="/dashboard/profile" class="btn-retour">🔙 Retour au profil</router-link>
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