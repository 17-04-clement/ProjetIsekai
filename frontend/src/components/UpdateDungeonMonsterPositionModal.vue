<script setup>

    import { ref, watch } from 'vue';

    import BaseModal from '@/components/BaseModal.vue';

    import { useUpdateDungeonMonsterPosition } from '@/composables/useUpdateDungeonMonsterPosition.js';

    const props = defineProps({
        visible: Boolean,
        dungeonId: String,
        currentPosition: Number,
        maxPosition: Number,
        monsterName: String
    });

    const emit = defineEmits(['close', 'updated']);

    const newPosition = ref(1);

    const isUpdated = ref(false);

    const {
        updatePosition,
        isLoading,
        error,
        successMessage
    } = useUpdateDungeonMonsterPosition();

    watch(
        () => [props.visible, props.currentPosition],
        ([visible, currentPosition]) => {
            if (visible) {
                newPosition.value = currentPosition;
                isUpdated.value = false;
                error.value = '';
                successMessage.value = '';
            }
        }
    );

    async function confirmUpdate() {
        const updated = await updatePosition(
            props.dungeonId,
            props.currentPosition,
            newPosition.value
        );

        if (updated) {
            isUpdated.value = true;
            emit('updated');
        }
    }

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
            <select id="dungeon-monster-position" v-model.number="newPosition" :disabled="isLoading">
                <option v-for="position in maxPosition" :key="position" :value="position">
                    Position {{ position }}{{ position === currentPosition ? ' (actuelle)' : '' }}
                </option>
            </select>

            <p class="position-hint">
                Les autres monstres seront décalés automatiquement pour garder une liste sans trou.
            </p>

            <p v-if="error" class="update-error" role="alert">{{ error }}</p>

            <div class="modal-actions">

                <button
                    type="submit"
                    class="modal-button confirm-button"
                    :disabled="isLoading || newPosition === currentPosition"
                >
                    {{ isLoading ? 'Mise à jour…' : 'Enregistrer la position' }}
                </button>
                <button
                    type="button"
                    class="modal-button cancel-button"
                    :disabled="isLoading"
                    @click="$emit('close')"
                >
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
