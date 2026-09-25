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

        <p class="delete-text">Voulez-vous vraiment supprimer cet aventurier ?</p>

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

    .delete-text {
        font-size: medium;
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
            font-size: small;
        }
        
    }

</style>
