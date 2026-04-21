<script setup>

defineProps({
    visible: Boolean
});

defineEmits(['close']);

</script>

<template>

    <!-- Modal de confirmation connexion ou d'inscription -->
    <div v-if="visible" class="modal-overlay">

        <div class="modal-content">
            <button class="modal-close" aria-label="Fermer" @click="$emit('close')">&times;</button>
            <h2>Bonjour aventurier ! et bienvenue dans l'Isekai !</h2>
            <p>Êtes-vous déjà un aventurier aguerri ou un nouveau voyageur ?</p>
            <button id="confirm-btn" class="btn-aventure">Oui je suis un aventurier aguerri !!!</button>
            <button id="cancel-btn" class="btn-aventure">Non, je suis un nouveau voyageur !</button>
        </div>

    </div>

</template>

<style scoped>

.btn-aventure {
    font-size: 25px;
    margin: 30px 0px 30px 0px;
    background: linear-gradient(90deg, #8e44ad, #3498db);
}

.modal-overlay {
    display: flex;
    justify-content: center;
    align-items: center;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.7);
    z-index: 1000;
    animation: fadeIn 0.3s ease;
}

.modal-content {
    display: flex;
    flex-direction: column;
    background: linear-gradient(135deg, #f0e6f6, #ffffff);
    border: 3px solid #663399;
    border-radius: 15px;
    padding: 30px;
    max-width: 500px;
    text-align: center;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    font-family: 'Segoe UI', sans-serif;
    color: #333;
}

.modal-content h2 {
    color: #663399;
    margin-bottom: 15px;
}

.modal-content p {
    margin: 10px 0;
    font-size: large;
}

.modal-close {
    background-color: #005dff;
    padding: 2px 10px;
    font-size: 24px;
    cursor: pointer;
    margin: 0px 0px 0px auto;
}


#resume-infos {
    background-color: rgba(255, 255, 255, 0.8);
    background-image: url('../images/bois-fond.jpg');
    background-size: cover;
    background-position: center;
    border: 1px solid #ccc;
    border-radius: 8px;
    padding: 15px;
    margin: 15px 0;
    text-align: left;
    font-size: 0.9rem;
    color: white;
    text-align: center;
}

.modal-buttons {
    margin-top: 20px;
}

.modal-buttons button {
    margin: 0 10px;
    padding: 10px 20px;
    font-size: 16px;
}

</style>