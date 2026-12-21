<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref, watch } from 'vue';

    // Importation du/des composable(s) pour le composant.
    import { useAdminDungeonMonsters } from '@/composables/dungeons/useAdminDungeonMonsters.js';

    // Importation du composant de la base d'une modale.
    import BaseModal from '@/components/BaseModal.vue';

    // Définition du/des propriété(s) reçue(s) par le composant
    const props = defineProps({
        visible: Boolean,
        dungeonId: String,
        currentPosition: Number,
        maxPosition: Number,
        monsterName: String
    });

    // Définition du/des événement(s) émis par le composant
    const emit = defineEmits(['close', 'updated']);

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        updatePosition,
        isSubmitting,
        actionError,
        successMessage,
        clearActionMessages
    } = useAdminDungeonMonsters();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const newPosition = ref(1);
    const isUpdated = ref(false);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    async function confirmUpdate() {
        const updated = await updatePosition(props.dungeonId, props.currentPosition, newPosition.value);

        if (updated) {
            isUpdated.value = true;
            emit('updated');
        }
    }

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(
        () => [props.visible, props.currentPosition],
        ([visible, currentPosition]) => {
            if (visible) {
                newPosition.value = currentPosition;
                isUpdated.value = false;
                clearActionMessages();
            }
        }
    );

</script>

<template>

    <BaseModal
        :visible="visible"
        :title="isUpdated ? 'Position mise à jour' : 'Modifier la position'"
        close-label="Fermer la modification de position"
        @close="$emit('close')"
    >

        <div v-if="isUpdated" class="update-success" role="status" aria-live="polite">

            <p>{{ successMessage }}</p>

            <button type="button" class="modal-button cancel-button" @click="$emit('close')">
                Fermer
            </button>

        </div>

        <form v-else class="position-form" @submit.prevent="confirmUpdate">

            <p>Choisissez la place de <strong>« {{ monsterName }} »</strong> dans ce donjon.</p>

            <label for="dungeon-monster-position">Nouvelle position :</label>

            <select id="dungeon-monster-position" v-model.number="newPosition" :disabled="isSubmitting ">

                <option v-for="position in maxPosition" :key="position" :value="position">
                    Position {{ position }}{{ position === currentPosition ? ' (actuelle)' : '' }}
                </option>

            </select>

            <p class="position-hint">Les autres monstres seront décalés automatiquement pour garder une liste sans trou.</p>

            <p v-if="actionError" class="update-error" role="alert">{{ actionError }}</p>

            <div class="modal-actions">

                <button type="submit" class="modal-button confirm-button" :disabled="isSubmitting  || newPosition === currentPosition">
                    {{ isSubmitting  ? 'Mise à jour…' : 'Enregistrer la position' }}
                </button>

                <button type="button" class="modal-button cancel-button" :disabled="isSubmitting " @click="$emit('close')">
                    Annuler
                </button>

            </div>

        </form>

    </BaseModal>

</template>

<style scoped>

    .position-form {
        display: grid;
        min-width: min(360px, 75vw);
        gap: 12px;
        text-align: left;
    }

    .position-form select {
        padding: 9px;
        border: 1px solid #999;
        border-radius: 6px;
        font: inherit;
    }

    .position-hint {
        margin: 0;
        font-size: 0.9rem;
    }

    .update-error {
        margin: 0;
        color: #ffb3b3;
        font-weight: 700;
    }

    .update-success {
        display: flex;
        margin: 15px;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        color: #b7f7b7;
    }

    .modal-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 10px;
    }

    .modal-button {
        padding: 8px 14px;
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 8px;
        color: white;
        font: inherit;
        cursor: pointer;
    }

    .confirm-button {
        background: #245b35;
    }

    .cancel-button {
        background: #38536e;
    }

    .modal-button:disabled {
        cursor: not-allowed;
        opacity: 0.65;
    }

</style>
