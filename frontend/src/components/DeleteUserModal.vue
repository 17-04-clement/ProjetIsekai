<script setup>

    import { ref, watch } from 'vue';

    import BaseModal from '@/components/BaseModal.vue';

    import { useDeleteUser } from '@/composables/useDeleteUser';
    
    const {
        handleDeleteUser,
        isLoading
    } = useDeleteUser();

    const props = defineProps({
        visible: Boolean,
        userId: Number,
        userFirstName: String,
        userLastName: String
    });

    const emit = defineEmits(['close', 'deleted']);
    const isDeleted = ref(false);

    watch(() => props.visible, (visible) => {
        if (visible) {
            isDeleted.value = false;
        }
    });

    const handleConfirmDelete = async (userId) => {
        const success = await handleDeleteUser(userId);

        if (success) {
            isDeleted.value = true;
            emit('deleted');
        }
    };

</script>

<template>

    <BaseModal :visible="visible" :title="isDeleted ? 'Aventurier supprimé' : 'Bonjour aventurier admin !'" @close="$emit('close')">

        <div v-if="isDeleted" class="delete-success" role="status" aria-live="polite">

            <p>L’aventurier a été supprimé avec succès.</p>

            <button class="cancel-modal" @click="$emit('close')">
                Fermer
            </button>

        </div>

        <template v-else>

            <div class="text-container">

                <p class="delete-text">Voulez-vous vraiment supprimer l'aventurier : {{ props.userLastName }} {{ props.userFirstName }} ?</p>

            </div>

            <div class="buttons-modal-container">

                <button title="Oui" class="confirm-modal" @click="handleConfirmDelete(userId)" :disabled="isLoading">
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

    .delete-text {
        color: aliceblue;
        width: 100%;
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
            font-size: small;
        }
        
    }

</style>
