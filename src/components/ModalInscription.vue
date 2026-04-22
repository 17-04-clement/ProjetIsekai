<script setup>

import { formatKey, getLabel } from '@/utils/helpers.js';
import { onMounted, reactive, watch } from 'vue'; // Retrait de defineProps/Emits

const formData = reactive({
    nom: "",
    prenom: "",
    adresse_magique: "",
    sexe: "",
    age: "",
    arme: "",
    classe: "",
    histoire: "",
});

const props = defineProps({
    visible: Boolean
});

const emit = defineEmits(['close']);

const loadData = () => {
const savedForm = localStorage.getItem("myForm");
if (savedForm) {
    Object.assign(formData, JSON.parse(savedForm));
}
};

// Charge au montage
onMounted(loadData);

// Re-charge quand la modale devient visible
watch(() => props.visible, (newVal) => {
if (newVal) loadData();
});

</script>

<template>

<!-- Modal de confirmation personnalisée -->
<div v-if="visible" class="modal-overlay">

    <div class="modal-content">

        <h2>Confirmer votre inscription dans l'Isekai ?</h2>
        <p>Voici un résumé de vos informations :</p>

        <div id="resume-infos">

            <!-- Affichage personnalisé pour Nom et Prénom -->
            <p>
                <strong class="titleResume">Nom/Prénom :</strong> {{ formatKey(formData.nom) }} {{ formatKey(formData.prenom) }}
            </p>

            <!-- Boucle pour le reste des infos (en excluant nom et prenom) -->
            <template v-for="(value, key) in formData" :key="key">
                <p v-if="key !== 'nom' && key !== 'prenom'">
                    <strong class="titleResume">{{ formatKey(key) }} :</strong> {{ getLabel(key, value, formData) }}
                </p>
            </template>

        </div>
        
        <p>Prêt pour votre aventure dans l'Isekai ?</p>

        <div class="modal-buttons">

            <button class="btn-aventure">✅ Confirmer</button>
            <button class="btn-retour" @click="$emit('close')">❌ Annuler</button>

        </div>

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

.titleResume {
    color: #e7b307;
    font-weight: bold;
}

</style>