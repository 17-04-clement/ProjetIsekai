<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref, watch } from 'vue';

    // Importation du/des composable(s) pour le composant.
    import { useAdminDeleteMonster } from '@/composables/monsters/useAdminDeleteMonster.js';

    // Importation du composant de la base d'une modale.
    import BaseModal from '@/components/BaseModal.vue';
    
    // Définition du/des propriété(s) reçue(s) par le composant
    const props = defineProps({
        visible: Boolean,
        monsterId: [String, Number],
        monsterName: String
    });

    // Définition du/des événement(s) émis par le composant
    const emit = defineEmits(['close', 'deleted']);

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        handleDeleteMonster,
        isLoading,
        error
    } = useAdminDeleteMonster();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const isDeleted = ref(false);
    const successMessage = ref('');

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    const handleConfirmDelete = async (monsterId) => {

        const message = await handleDeleteMonster(monsterId);

        if (message) {
            isDeleted.value = true;
            successMessage.value = message;
            emit('deleted');
        }
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(() => props.visible, (visible) => {
        if (visible) {
            isDeleted.value = false;
            successMessage.value = '';
            error.value = null;
        }
    });

</script>

<template>

    <BaseModal
        :visible="visible"
        :title="isDeleted ? 'Monstre supprimé' : 'Bonjour aventurier admin !'"
        @close="$emit('close')"
    >

        <p v-if="error && !isDeleted" class="delete-error" role="alert">{{ error }}</p>

        <div v-if="isDeleted" class="delete-success" role="status" aria-live="polite">

            <p>{{ successMessage }}</p>

            <button class="cancel-modal" @click="$emit('close')">
                Fermer
            </button>

        </div>

        <template v-else>

            <div class="text-container">

                <p class="delete-text">Voulez-vous vraiment supprimer le monstre ? :</p>

                <p class="delete-text"><b>"{{ props.monsterName }}"</b></p>

                <p class="delete-text">Ses associations aux donjons seront supprimées. Tout donjon qui n’aura alors plus de monstre disponible sera désactivé.</p>

                <p class="delete-text">La fiche du monstre et ses associations de butins seront supprimées; les fiches des butins, elles, seront conservées.</p>

            </div>

            <div class="buttons-modal-container">

                <button title="Oui" class="confirm-modal" @click="handleConfirmDelete(props.monsterId)" :disabled="isLoading">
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
        min-height: 150px;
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
