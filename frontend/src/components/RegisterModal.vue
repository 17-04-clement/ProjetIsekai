<script setup>

    import { computed } from 'vue';

    import { formatKey, getLabel } from '@/utils/helpers.js';

    import BaseModal from '@/components/BaseModal.vue';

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

    const formData = computed(() => props.formData)

    const emit = defineEmits(['close']);

    const handleConfirm = async () => {
        const registrationSucceeded = await props.onConfirm();

        if (registrationSucceeded) {
            emit('close');
        }
    };

</script>

<template>

    <BaseModal :visible="visible" title="Confirmer votre Register dans l'Isekai ?" @close="$emit('close')">

        <p>Voici un résumé de vos informations :</p>

        <div class="resume-infos">

            <!-- Affichage personnalisé pour Nom et Prénom -->
            <p>
                <strong class="titleResume">Nom/Prénom :</strong> {{ formatKey(formData.nom) }} {{ formatKey(formData.prenom) }}
            </p>

            <!-- Affichage de l'email sans mise en forme -->
            <p>
                <strong class="titleResume">Email :</strong> {{ formData.email }}
            </p>

            <!-- Boucle pour le reste des infos (en excluant nom et prenom) -->
            <template v-for="(value, key) in formData" :key="key">

                <p v-if="key !== 'nom' && key !== 'prenom' && key !== 'motdepasse' && key !== 'confirmMotdepasse' && key !== 'email'">
                    <strong class="titleResume">{{ formatKey(key) }} :</strong> {{ getLabel(key, value, formData) }}
                </p>
                
            </template>

        </div>

        <p>Prêt pour votre aventure dans l'Isekai ?</p>

        <p v-if="errorMessage" class="error-message" role="alert">{{ errorMessage }}</p>

        <button
            @click="handleConfirm"
            class="btn-aventure"
            :disabled="Boolean(errorMessage)"
        >
            ✅ Confirmer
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

    .titleResume {
        color: #e7b307;
        font-weight: bold;
    }

    .error-message {
        color: #b00020;
        font-weight: bold;
    }

    .btn-aventure {
        font-size: 20px;
        background: linear-gradient(90deg, #f73434, #7b3af5);
    }

    .btn-aventure:hover {
        background: linear-gradient(90deg, #7b3af5, #f73434);
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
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
