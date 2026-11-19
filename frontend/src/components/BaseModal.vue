<script setup>

    // Définition du/des propriété(s) reçue(s) par le composant
    defineProps({
        visible: Boolean,
        title: String,
        closeLabel: {
            type: String,
            default: 'Fermer'
        }
    });

    // Définition du/des événement(s) émis par le composant
    defineEmits(['close']);

</script>

<template>

    <!-- Base principale d'une modale du site Isekai -->
    <div v-if="visible" class="modal-overlay" @click="$emit('close')">

        <div class="modal-content" @click.stop>

            <button title="Annuler" class="modal-close" :aria-label="closeLabel" @click="$emit('close')">
                &times;
            </button>

            <h2 v-if="title" class="modal-title">{{ title }}</h2>

            <slot />

        </div>

    </div>

</template>

<style scoped>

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
        animation: fadeIn 0.5s ease;
    }

    .modal-content {
        background: rgb(0 0 0);
        color: aliceblue;
        text-decoration: none;
        border: 3px solid #ffffff;
        border-radius: 15px;
        padding: 15px;
        max-width: 500px;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        font-family: 'Segoe UI', sans-serif;
        position: relative;
    }

    .modal-title {
        font-size: x-large;
        color: #ffd484;
        margin-bottom: 15px;
    }

    .modal-close {
        background: linear-gradient(90deg, #3498db, #8e44ad);
        padding: 2px 10px;
        font-size: 20px;
        cursor: pointer;
        margin: 0px 0px 0px auto;
        border: none;
        color: white;
        border-radius: 50%;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .modal-close:hover {
        background: linear-gradient(90deg, #8e44ad, #3498db);
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    @media (max-width: 640px) {

        .modal-title {
            font-size: small;
        }

        .modal-content {
            max-width: 280px
        }

    }

</style>
