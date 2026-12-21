<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { reactive, ref, watch } from 'vue';

    // Importation du/des composable(s) pour le composant.
    import { useUserShopInventory } from '@/composables/game/useUserShopInventory.js';

    // Importation du composant de la base d'une modale.
    import BaseModal from '@/components/BaseModal.vue';

    // Définition du/des propriété(s) reçue(s) par le composant
    const props = defineProps({
        visible: Boolean,
        itemId: [String, Number],
        itemName: String,
        price: Number,
        isAvailable: Boolean
    });

    // Définition du/des événement(s) émis par le composant
    const emit = defineEmits(['close', 'updated']);

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        updateSelectedItemShopInventory,
        shopError,
        isMutating
    } = useUserShopInventory({ autoLoad: false });

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const isUpdated = ref(false);
    const form = reactive({
        price: 0,
        is_available: false
    });

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    async function handleConfirmUpdate() {

        const success = await updateSelectedItemShopInventory(props.itemId, { price: form.price, is_available: form.is_available });

        if (success) {
            isUpdated.value = true;
            emit('updated');
        }
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(
        () => [props.visible, props.itemId, props.price, props.isAvailable],
        ([visible, itemId, price, isAvailable]) => {
            if (visible && itemId !== null && itemId !== undefined) {
                form.price = Number(price ?? 0);
                form.is_available = Boolean(Number(isAvailable));
                isUpdated.value = false;
                shopError.value = null;
            }
        }
    );

</script>

<template>

    <BaseModal
        :visible="visible"
        :title="isUpdated ? 'Objet du magasin mis à jour' : 'Modifier l’objet du magasin'"
        close-label="Fermer la modification de l'objet"
        @close="$emit('close')"
    >

        <p v-if="shopError && !isUpdated" class="modal-error" role="alert">{{ shopError }}</p>

        <div v-if="isUpdated" class="modal-success" role="status" aria-live="polite">

            <p>L'objet du magasin a été mis à jour avec succès.</p>

            <button type="button" class="cancel-modal" @click="$emit('close')">
                Fermer
            </button>

        </div>

        <form v-else class="update-form" @submit.prevent="handleConfirmUpdate">

            <p>Objet : <strong>{{ props.itemName }}</strong></p>

            <label for="shop-item-price">Prix (pièces d’or)</label>

            <input
                id="shop-item-price"
                v-model.number="form.price"
                type="number"
                min="0"
                max="4294967295"
                step="1"
                required
                :disabled="isMutating"
            >

            <label class="availability-label">
                <input
                    v-model="form.is_available"
                    type="checkbox"
                    :disabled="isMutating"
                >
                Disponible à l’achat
            </label>

            <div class="modal-actions">

                <button type="submit" class="confirm-modal" :disabled="isMutating">
                    {{ isMutating ? 'Mise à jour...' : 'Enregistrer' }}
                </button>

                <button type="button" class="cancel-modal" @click="$emit('close')" :disabled="isMutating">
                    Annuler
                </button>

            </div>

        </form>

    </BaseModal>

</template>

<style scoped>

    .update-form {
        display: grid;
        gap: 12px;
        min-width: min(320px, 70vw);
        text-align: left;
    }

    .update-form > input[type="number"] {
        padding: 8px;
        border: 1px solid #aaa;
        border-radius: 8px;
    }

    .availability-label {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .modal-actions {
        display: flex;
        justify-content: center;
        gap: 12px;
        margin-top: 8px;
    }

    .modal-error {
        color: #fca5a5;
        font-weight: 700;
    }

    .modal-success {
        color: #86efac;
        font-weight: 700;
    }

</style>
