<script setup>

    import { ref, watch } from 'vue';

    import BaseModal from '@/components/BaseModal.vue';

    import { useDeleteMonsterLoot } from '@/composables/useDeleteMonsterLoot.js';

    const props = defineProps({
        visible: Boolean,
        monsterId: [String, Number],
        loot: {
            type: Object,
            default: null
        },
        isLastLoot: Boolean
    });

    const emit = defineEmits(['close', 'deleted']);

    const isDeleted = ref(false);

    const {
        deleteMonsterLoot,
        isLoading,
        error,
        successMessage
    } = useDeleteMonsterLoot();

    watch(() => props.visible, (visible) => {
        if (visible) {
            isDeleted.value = false;
            error.value = '';
            successMessage.value = '';
        }
    });

    async function confirmDelete() {
        const deleted = await deleteMonsterLoot(props.monsterId, props.loot.id);

        if (deleted) {
            isDeleted.value = true;
            emit('deleted');
        }
    };

</script>

<template>

    <BaseModal
        :visible="visible"
        :title="isDeleted ? 'Butin retiré' : 'Retirer ce butin du monstre ?'"
        close-label="Fermer la confirmation de retrait du butin"
        @close="$emit('close')"
    >
        <div v-if="isDeleted" class="modal-success" role="status" aria-live="polite">
            <p>{{ successMessage }}</p>
            <button type="button" class="modal-button cancel-button" @click="$emit('close')">Fermer</button>
        </div>

        <template v-else-if="loot">
            <div class="confirmation-text">
                <p>Retirer <strong>« {{ loot.name }} »</strong> de ce monstre ?</p>
                <p v-if="isLastLoot">
                    C’est son dernier butin : le monstre sera rendu indisponible. Les donjons sans autre monstre disponible seront désactivés.
                </p>
                <p v-else>
                    Le monstre conservera ses autres butins; son statut de disponibilité ne changera pas.
                </p>
            </div>

            <p v-if="error" class="modal-error" role="alert">{{ error }}</p>

            <div class="modal-actions">
                <button type="button" class="modal-button confirm-button" :disabled="isLoading" @click="confirmDelete">
                    {{ isLoading ? 'Retrait…' : 'Oui, retirer' }}
                </button>
                <button type="button" class="modal-button cancel-button" :disabled="isLoading" @click="$emit('close')">
                    Annuler
                </button>
            </div>
        </template>
    </BaseModal>

</template>

<style scoped>

    .confirmation-text {
        max-width: 420px;
        margin: 12px auto;
    }

    .modal-error {
        color: #ffb3b3;
        font-weight: 700;
    }

    .modal-success {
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
        background: #9c2525;
    }

    .cancel-button {
        background: #38536e;
    }

    .modal-button:disabled {
        cursor: not-allowed;
        opacity: 0.65;
    }

</style>
