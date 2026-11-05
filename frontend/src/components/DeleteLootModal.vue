<script setup>

    import { ref, watch } from 'vue';

    import BaseModal from '@/components/BaseModal.vue';

    import { useDeleteLoot } from '@/composables/useDeleteLoot';

    const {
        handleDeleteLoot,
        isLoading,
        error
    } = useDeleteLoot();

    const props = defineProps({
        visible: Boolean,
        lootId: [String, Number],
        lootName: String
    });

    const emit = defineEmits(['close', 'deleted']);
    const isDeleted = ref(false);

    watch(() => props.visible, (visible) => {
        if (visible) {
            isDeleted.value = false;
            error.value = null;
        }
    });

    const handleConfirmDelete = async (lootId) => {

        const success = await handleDeleteLoot(lootId);

        if (success) {
            isDeleted.value = true;
            emit('deleted');
        }
    };

</script>

<template>

    <BaseModal :visible="visible" :title="isDeleted ? 'Butin supprimé' : 'Bonjour aventurier admin !'" @close="$emit('close')">

        <p v-if="error && !isDeleted" class="delete-error" role="alert">{{ error }}</p>

        <div v-if="isDeleted" class="delete-success" role="status" aria-live="polite">

            <p>Le butin a été supprimé avec succès.</p>

            <button class="cancel-modal" @click="$emit('close')">
                Fermer
            </button>

        </div>

        <template v-else>

            <div class="text-container">

                <p class="delete-text">Voulez-vous vraiment supprimer le butin ? :</p>
                <p class="delete-text"><b>"{{ props.lootName }}"</b></p>
                <p class="delete-text">(Les données liées aux joueurs et aux butins seront supprimées à jamais)</p>

            </div>

            <div class="buttons-modal-container">

                <button title="Oui" class="confirm-modal" @click="handleConfirmDelete(props.lootId)" :disabled="isLoading">
                    {{ isLoading ? 'Suppression...' : 'Oui' }}
                </button>

                <button title="Non" class="cancel-modal" @click="$emit('close')">
                    Non
                </button>

            </div>

        </template>

    </BaseModal>

</template>

<style scoped>

    .text-container {
        height: 115px;
        margin: 10px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-around;
    }

    .delete-text {
        width: 80%;
        font-size: medium;
    }

    .delete-success {
        margin: 15px;
        font-weight: bold;
        color: green;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
    }

    .delete-error {
        margin: 10px;
        color: #b91c1c;
        font-weight: 700;
    }

    .buttons-modal-container {
        margin: 10px;
        display: flex;
        flex-direction: row;
        justify-content: space-evenly;
    }

    @media (max-width: 640px) {

        .confirm-modal {
            font-size: small;
        }

        .cancel-modal {
            font-size: small;
        }

        .delete-text {
            width: 100%;
            font-size: small;
        }
        
    }

</style>
