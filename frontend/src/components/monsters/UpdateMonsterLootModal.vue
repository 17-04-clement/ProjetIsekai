<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { reactive, ref, watch } from 'vue';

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
        }
    });

    // Définition du/des événement(s) émis par le composant
    const emit = defineEmits(['close', 'updated']);

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        updateMonsterLoot,
        isSubmitting,
        actionError,
        successMessage,
        clearActionMessages
    } = useAdminMonsterLoots();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const isUpdated = ref(false);
    const form = reactive({
        drop_chance: 100,
        quantity_min: 1,
        quantity_max: 1
    });

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    async function submitUpdate() {
        const updated = await updateMonsterLoot(props.monsterId, props.loot.id, form);

        if (updated) {
            isUpdated.value = true;
            emit('updated');
        }
    }

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(
        () => [props.visible, props.loot],
        ([visible, loot]) => {
            if (visible && loot) {
                form.drop_chance = Number(loot.drop_chance);
                form.quantity_min = Number(loot.quantity_min);
                form.quantity_max = Number(loot.quantity_max);
                isUpdated.value = false;
                clearActionMessages();
            }
        }
    );

</script>

<template>

    <BaseModal
        :visible="visible"
        :title="isUpdated ? 'Butin modifié' : 'Modifier les paramètres du butin'"
        close-label="Fermer la modification du butin"
        @close="$emit('close')"
    >

        <div v-if="isUpdated" class="modal-success" role="status" aria-live="polite">

            <p>{{ successMessage }}</p>

            <button type="button" class="modal-button cancel-button" @click="$emit('close')">
                Fermer
            </button>

        </div>

        <form v-else-if="loot" class="loot-form" @submit.prevent="submitUpdate">

            <p>Butin : <strong>{{ loot.name }}</strong></p>

            <label for="monster-loot-drop-chance">Chance de drop (%)</label>

            <input
                id="monster-loot-drop-chance"
                v-model.number="form.drop_chance"
                type="number"
                min="0"
                max="100"
                step="0.01"
                required
                :disabled="isSubmitting"
            >

            <label for="monster-loot-quantity-min">Quantité minimale</label>

            <input
                id="monster-loot-quantity-min"
                v-model.number="form.quantity_min"
                type="number"
                min="1"
                max="4294967295"
                step="1"
                required
                :disabled="isSubmitting"
            >

            <label for="monster-loot-quantity-max">Quantité maximale</label>

            <input
                id="monster-loot-quantity-max"
                v-model.number="form.quantity_max"
                type="number"
                min="1"
                max="4294967295"
                step="1"
                required
                :disabled="isSubmitting"
            >

            <p v-if="actionError " class="modal-error" role="alert">{{ actionError }}</p>

            <div class="modal-actions">

                <button type="submit" class="modal-button confirm-button" :disabled="isSubmitting">
                    {{ isSubmitting ? 'Modification…' : 'Enregistrer' }}
                </button>

                <button type="button" class="modal-button cancel-button" :disabled="isSubmitting" @click="$emit('close')">
                    Annuler
                </button>

            </div>

        </form>

    </BaseModal>

</template>

<style scoped>

    .loot-form {
        display: grid;
        min-width: min(360px, 75vw);
        gap: 10px;
        text-align: left;
    }

    .loot-form input {
        box-sizing: border-box;
        width: 100%;
        padding: 9px;
        border: 1px solid #999;
        border-radius: 6px;
        font: inherit;
    }

    .modal-error {
        margin: 0;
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
