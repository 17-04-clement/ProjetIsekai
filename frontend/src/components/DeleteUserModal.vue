<script setup>

    import BaseModal from '@/components/BaseModal.vue';

    import { useDeleteUser } from '@/composables/useDeleteUser';
    
    const {
        handleDeleteUser,
        isLoading
    } = useDeleteUser();

    defineProps({
        visible: Boolean,
        userId: Number
    });

    const emit = defineEmits(['close']);

    const handleConfirmDelete = async (userId) => {
        const success = await handleDeleteUser(userId);

        if (success) {
            emit('close');
        }
    };

</script>

<template>

    <BaseModal :visible="visible" title="Bonjour aventurier admin !" @close="$emit('close')">

        <p>Voulez-vous vraiment supprimer cet aventurier ?</p>

        <div class="buttons-modal-container">

            <button title="Oui" class="confirm-modal" @click="handleConfirmDelete(userId)" :disabled="isLoading">
                {{ isLoading ? 'Suppression...' : 'Oui' }}
            </button>

            <button title="Non" class="cancel-modal" @click="$emit('close')">
                Non
            </button>

        </div>

    </BaseModal>

</template>

<style setup>

    .confirm-modal {
        background-color: darkgreen;
    }

    .cancel-modal {
        background-color: darkred;
    }

    .buttons-modal-container {
        margin: 10px;
        display: flex;
        flex-direction: row;
        justify-content: space-evenly;
    }

</style>
