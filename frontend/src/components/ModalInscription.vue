<script setup>

import BaseModal from '@/components/BaseModal.vue';
import { formatKey, getLabel } from '@/utils/helpers.js';
import { computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const props = defineProps({
    visible: Boolean,
    formData : {
        type: Object,
        required: true,
    },
    onConfirm: {
        type: Function,
        required: true,
    }
});

const formData = computed(() => props.formData)

const emit = defineEmits(['close']);


const handleConfirm = () => {
    props.onConfirm();
    emit('close')
    router.push('/profile');
};


</script>

<template>

    <BaseModal :visible="visible" title="Confirmer votre inscription dans l'Isekai ?" @close="$emit('close')">

        <p>Voici un résumé de vos informations :</p>

        <div class="resume-infos">

            <!-- Affichage personnalisé pour Nom et Prénom -->
            <p>
                <strong class="titleResume">Nom/Prénom :</strong> {{ formatKey(formData.nom) }} {{ formatKey(formData.prenom) }}
            </p>

            <!-- Boucle pour le reste des infos (en excluant nom et prenom) -->
            <template v-for="(value, key) in formData" :key="key">

                <p v-if="key !== 'nom' && key !== 'prenom' && key !== 'motdepasse'">
                    <strong class="titleResume">{{ formatKey(key) }} :</strong> {{ getLabel(key, value, formData) }}
                </p>
                
            </template>

        </div>

        <p>Prêt pour votre aventure dans l'Isekai ?</p>

        <button @click="handleConfirm" class="btn-aventure">✅ Confirmer</button>

    </BaseModal>

</template>

<style scoped>

.resume-infos {
    background-color: rgba(255, 255, 255, 0.8);
    background-image: url('../images/bois-fond.jpg');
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

.btn-aventure {
    font-size: 20px;
    background: linear-gradient(90deg, #f73434, #7b3af5);
}

.btn-aventure:hover {
    background: linear-gradient(90deg, #7b3af5, #f73434);
    transform: scale(1.05);
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
}

.modal-content p {
    margin: 8px 0;
    font-size: large;
}

</style>