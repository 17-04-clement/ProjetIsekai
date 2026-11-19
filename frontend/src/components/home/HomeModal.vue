<script setup>

    // Importation du composant de la base d'une modale.
    import BaseModal from '@/components/BaseModal.vue';

    // Définition du/des propriété(s) reçue(s) par le composant
    defineProps({
        visible: Boolean
    });

    // Définition du/des événement(s) émis par le composant
    defineEmits(['close']);

</script>

<template>

    <BaseModal
        :visible="visible"
        title="Bonjour aventurier !"
        @close="$emit('close')"
    >

        <p>Êtes-vous déjà un aventurier aguerri ou un nouveau voyageur ?</p>

        <div class="buttons-home-container">

            <router-link title="Ancien aventurier" to="/login" class="btn-aventure">Oui, je suis un aventurier aguerri !!!</router-link>

            <router-link title="Nouveau aventurier" to="/register" class="btn-aventure">Non, je suis un nouveau voyageur !</router-link>

        </div>

    </BaseModal>

</template>

<style scoped>

    .btn-aventure {
        font-size: 18px;
        margin: 18px 0px 20px 0px;
        background: linear-gradient(90deg, #8e44ad, #3498db);
    }

    .btn-aventure:hover {
        background: linear-gradient(90deg, #6118bb, #0094f7);
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
    }

    .buttons-home-container {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    @media (max-width: 640px) {
        
        .btn-aventure {
            font-size: 14px;
            margin: 20px 0px 15px 0px;
            background: linear-gradient(90deg, #8e44ad, #3498db);
        }

    }

</style>
