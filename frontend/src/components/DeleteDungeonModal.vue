<script setup>

    import { ref, watch } from 'vue';

    import BaseModal from '@/components/BaseModal.vue';

    import { useDeleteDungeon } from '@/composables/useDeleteDungeon';
    
    const {
        handleDeleteDungeon,
        isLoading
    } = useDeleteDungeon();

    const props = defineProps({
        visible: Boolean,
        dungeonId: String,
        dungeonName: String
    });

    const emit = defineEmits(['close', 'deleted']);
    const isDeleted = ref(false);

    watch(() => props.visible, (visible) => {
        if (visible) {
            isDeleted.value = false;
        }
    });

    const handleConfirmDelete = async (dungeonId) => {

        const success = await handleDeleteDungeon(dungeonId);

        if (success) {
            isDeleted.value = true;
            emit('deleted');
        }
    };

</script>

<template>

    <BaseModal :visible="visible" :title="isDeleted ? 'Donjon supprimé' : 'Bonjour aventurier admin !'" @close="$emit('close')">

        <div v-if="isDeleted" class="delete-success" role="status" aria-live="polite">

            <p>Le donjon a été supprimé avec succès.</p>

            <button class="cancel-modal" @click="$emit('close')">
                Fermer
            </button>

        </div>

        <template v-else>

            <div class="text-container">

                <p class="delete-text">Voulez-vous vraiment supprimer le donjon ? :</p>
                <p class="delete-text"><b>"{{ props.dungeonName }}"</b></p>
                <p class="delete-text">(Les données liées aux joueurs et aux donjons seront supprimé à jamais)</p>

            </div>

            <div class="buttons-modal-container">

                <button title="Oui" class="confirm-modal" @click="handleConfirmDelete(dungeonId)" :disabled="isLoading">
                    {{ isLoading ? 'Suppression...' : 'Oui' }}
                </button>

                <button title="Non" class="cancel-modal" @click="$emit('close')">
                    Non
                </button>

            </div>

        </template>

    </BaseModal>

</template>

<style setup>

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
