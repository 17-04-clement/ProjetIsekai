<script setup>

import BaseModal from '@/components/BaseModal.vue';

defineProps({
    visible: Boolean
});

defineEmits(['close']);

</script>

<template>

    <BaseModal :visible="visible" title="Bonjour aventurier !" @close="$emit('close')">

        <p>Êtes-vous déjà un aventurier aguerri ou un nouveau voyageur ?</p>

        <div>
            <router-link to="/connexion" class="btn-aventure">Oui je suis un aventurier aguerri !!!</router-link> <!-- En attendant de faire une page de connexion, ce bouton ne fait rien pour le moment -->

            <router-link to="/inscription" class="btn-aventure">Non, je suis un nouveau voyageur !</router-link>
        </div>

    </BaseModal>

</template>

<style scoped>

.btn-aventure {
  font-size: 25px;
  margin: 20px 0px 20px 0px;
  background: linear-gradient(90deg, #8e44ad, #3498db);
}

.btn-aventure:hover {
  background: linear-gradient(90deg, #3498db, #8e44ad);
  transform: scale(1.05);
  box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
}

</style>