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
        position: Number,
        monsterName: String
    });

    // Définition du/des événement(s) émis par le composant
    const emit = defineEmits(['close', 'deleted']);

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        deleteDungeonMonster,
        isSubmitting,
        actionError,
        successMessage,
        clearActionMessages
    } = useAdminDungeonMonsters();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const isDeleted = ref(false);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    async function confirmDelete() {
        const deleted = await deleteDungeonMonster(props.dungeonId, props.position);

        if (deleted) {
            isDeleted.value = true;
            emit('deleted');
        }
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(() => props.visible, (visible) => {
        if (visible) {
            isDeleted.value = false;
            clearActionMessages();
        }
    });

</script>

<template>

    <BaseModal
        :visible="visible"
        :title="isDeleted ? 'Association supprimée' : 'Retirer ce monstre du donjon ?'"
        close-label="Fermer la confirmation"
        @close="$emit('close')"
    >
        <div v-if="isDeleted" class="delete-success" role="status" aria-live="polite">

            <p>{{ successMessage }}</p>

            <button type="button" class="cancel-modal" @click="$emit('close')">
                Fermer
            </button>

        </div>

        <template v-else>

            <div class="text-container">

                <p>Retirer <strong>« {{ monsterName }} »</strong> de ce donjon ?</p>
                
                <p>La fiche du monstre ne sera pas supprimée. Les positions des autres monstres seront réajustées.</p>
                
                <p>Si c’est le dernier monstre, le donjon sera automatiquement désactivé.</p>
            
            </div>

            <p v-if="actionError" class="delete-error" role="alert">{{ actionError }}</p>

            <div class="buttons-modal-container">

                <button type="button" class="confirm-modal" :disabled="isSubmitting" @click="confirmDelete">
                    {{ isSubmitting ? 'Suppression…' : 'Oui, retirer' }}
                </button>

                <button type="button" class="cancel-modal" :disabled="isSubmitting" @click="$emit('close')">
                    Annuler
                </button>

            </div>

        </template>

    </BaseModal>

</template>

<style scoped>

    .text-container {
        max-width: 420px;
        margin: 12px auto;
    }

    .delete-success {
        display: flex;
        margin: 15px;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        color: #b7f7b7;
    }

    .delete-error {
        color: #ffb3b3;
        font-weight: 700;
    }

    .buttons-modal-container {
        display: flex;
        margin: 16px 0 4px;
        justify-content: center;
        gap: 12px;
    }

    .confirm-modal, .cancel-modal {
        padding: 8px 14px;
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 8px;
        color: white;
        font: inherit;
        cursor: pointer;
    }

    .confirm-modal {
        background: #9c2525;
    }

    .cancel-modal {
        background: #38536e;
    }

    button:disabled {
        cursor: wait;
        opacity: 0.65;
    }

</style>
