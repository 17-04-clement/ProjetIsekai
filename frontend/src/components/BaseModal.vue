<script setup>

    // Définition du/des propriété(s) reçue(s) par le composant
    defineProps({
        visible: Boolean,
        title: String,
        closeLabel: {
            type: String,
            default: 'Fermer'
        },
        showButton: {
            type: Boolean,
            default: true
        },
        maxWidth: {
            type: String,
            default: '500px'
        }
    });

    // Définition du/des événement(s) émis par le composant
    defineEmits(['close']);

</script>

<template>

    <Transition name="modal">

        <!-- Base principale d'une modale du site Isekai -->
        <div v-if="visible" class="modal-overlay" @click="$emit('close')">

            <div class="modal-content" @click.stop>

                <button v-if="showButton" title="Annuler" class="modal-close" :aria-label="closeLabel" @click="$emit('close')">
                    &times;
                </button>

                <h2 v-if="title" class="modal-title">{{ title }}</h2>

                <slot />

            </div>

        </div>

    </Transition>

</template>

<style scoped>

    /* Transition du fond de la modale */
    .modal-enter-active, .modal-leave-active {
        transition: opacity 0.7s ease;
    }

    .modal-enter-from, .modal-leave-to {
        opacity: 0;
    }

    /* Transition de la fenêtre */
    .modal-enter-active .modal-content,
    .modal-leave-active .modal-content {
        transition: transform 0.7s ease, opacity 0.7s ease;
    }

    .modal-enter-from .modal-content, .modal-leave-to .modal-content {
        transform: translateY(25px) scale(0.90);
        opacity: 0;
    }

    /* Fond flouté */
    .modal-overlay {
        backdrop-filter: blur(4px);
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
    }

    .modal-content {
        background: rgb(0 0 0);
        color: aliceblue;
        text-decoration: none;
        border: 3px solid #ffffff;
        border-radius: 15px;
        padding: 15px;
        max-width: v-bind(maxWidth);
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

    @media (max-width: 640px) {

        .modal-title {
            font-size: small;
        }

        .modal-content {
            max-width: 280px
        }

    }

</style>
