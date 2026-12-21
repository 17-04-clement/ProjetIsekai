<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref, watch } from 'vue';

    // Importation du/des composable(s) pour le composant.
    import { useAdminMonsterLoots } from '@/composables/monsters/useAdminMonsterLoots.js';

    // Importation du composant de la base d'une modale.
    import BaseModal from '@/components/BaseModal.vue';

    // Définition du/des propriété(s) reçue(s) par le composant
    const props = defineProps({
        visible: Boolean,
        monsterId: [String, Number],
        loot: {
            type: Object,
            default: null
        },
        isLastLoot: Boolean
    });

    // Définition du/des événement(s) émis par le composant
    const emit = defineEmits(['close', 'deleted']);

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        deleteMonsterLoot,
        isSubmitting,
        actionError,
        successMessage,
        clearActionMessages
    } = useAdminMonsterLoots();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const isDeleted = ref(false);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    async function confirmDelete() {
        const deleted = await deleteMonsterLoot(props.monsterId, props.loot.id);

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
        :title="isDeleted ? 'Butin retiré' : 'Retirer ce butin du monstre ?'"
        close-label="Fermer la confirmation de retrait du butin"
        @close="$emit('close')"
    >

        <div v-if="isDeleted" class="modal-success" role="status" aria-live="polite">

            <p>{{ successMessage }}</p>

            <button type="button" class="modal-button cancel-button" @click="$emit('close')">
                Fermer
            </button>

        </div>

        <template v-else-if="loot">

            <div class="confirmation-text">

                <p>Retirer <strong>« {{ loot.name }} »</strong> de ce monstre ?</p>

                <p v-if="isLastLoot">C’est son dernier butin : le monstre sera rendu indisponible. Les donjons sans autre monstre disponible seront désactivés.</p>

                <p v-else>Le monstre conservera ses autres butins; son statut de disponibilité ne changera pas.</p>

            </div>

            <p v-if="actionError" class="modal-error" role="alert">{{ actionError }}</p>

            <div class="modal-actions">

                <button type="button" class="modal-button confirm-button" :disabled="isSubmitting" @click="confirmDelete">
                    {{ isSubmitting ? 'Retrait…' : 'Oui, retirer' }}
                </button>

                <button type="button" class="modal-button cancel-button" :disabled="isSubmitting" @click="$emit('close')">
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
