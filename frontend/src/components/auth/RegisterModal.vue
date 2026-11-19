<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { computed } from 'vue';

    // Importation du/des fonction(s) utilitaire(s)
    import { formatKey, getLabel } from '@/utils/helpers.js';

    // Importation du composant de la base d'une modale.
    import BaseModal from '@/components/BaseModal.vue';

    // Définition du/des propriété(s) reçue(s) par le composant
    const props = defineProps({
        visible: Boolean,
        formData : {
            type: Object,
            required: true,
        },
        errorMessage: {
            type: String,
            default: '',
        },
        onConfirm: {
            type: Function,
            required: true,
        }
    });

    // Définition du/des événement(s) émis par le composant
    const emit = defineEmits(['close']);

    // Déclaration de la/des propriété(s) calculée(s)
    const formData = computed(() => props.formData)

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    const handleConfirm = async () => {
        const registrationSucceeded = await props.onConfirm();

        if (registrationSucceeded) {
            emit('close');
        }
    };

</script>

<template>

    <BaseModal
        :visible="visible"
        title="Confirmer votre Register dans l'Isekai ?"
        @close="$emit('close')"
    >

        <p>Voici un résumé de vos informations :</p>

        <div class="resume-infos">

            <p><strong class="title-resume">Nom/Prénom :</strong> {{ formatKey(formData.nom) }} {{ formatKey(formData.prenom) }}</p>

            <p><strong class="title-resume">Email :</strong> {{ formData.email }}</p>

            <template v-for="(value, key) in formData" :key="key">

                <p v-if="key !== 'nom' && key !== 'prenom' && key !== 'motdepasse' && key !== 'confirmMotdepasse' && key !== 'email'">
                    <strong class="title-resume">{{ formatKey(key) }} :</strong> {{ getLabel(key, value, formData) }}
                </p>
                
            </template>

        </div>

        <p>Prêt pour votre aventure dans l'Isekai ?</p>

        <p v-if="errorMessage" class="error-message" role="alert">{{ errorMessage }}</p>

        <button @click="handleConfirm" class="confirm-modal" :disabled="Boolean(errorMessage)">
            Confirmer
        </button>

    </BaseModal>

</template>

<style scoped>

    .resume-infos {
        background-color: rgba(255, 255, 255, 0.8);
        background-image: url('/images/bois-fond.jpg');
        background-size: cover;
        background-position: center;
        border: 1px solid #ccc;
        border-radius: 8px;
        padding: 5px;
        margin: 5px 0;
        text-align: left;
        font-size: 0.9rem;
        color: white;
        text-align: center;
    }

    .title-resume {
        color: #e7b307;
        font-weight: bold;
    }

    .error-message {
        color: #b00020;
        font-weight: bold;
    }

    .confirm-modal:hover {
        transform: scale(1.05);
    }

    .btn-aventure:disabled {
        cursor: not-allowed;
        opacity: 0.5;
        transform: none;
        box-shadow: none;
    }

    .modal-content p {
        margin: 8px 0;
        font-size: large;
    }

</style>
