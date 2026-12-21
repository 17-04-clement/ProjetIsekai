<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref, watch } from 'vue';

    // Importation du/des composable(s) pour le composant.
    import { useUserShopInventory } from '@/composables/game/useUserShopInventory.js';

    // Importation du composant de la base d'une modale.
    import BaseModal from '@/components/BaseModal.vue';

    //Définition du/des propriété(s) reçue(s) par le composant
    const props = defineProps({
        visible: Boolean,
        itemId: [String, Number],
        itemName: String
    });

    // Définition du/des événement(s) émis par le composant
    const emit = defineEmits(['close', 'deleted']);

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        deleteSelectedItemShopInventory,
        shopError,
        isMutating
    } = useUserShopInventory({ autoLoad: false });

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const isDeleted = ref(false);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    const handleConfirmDelete = async (itemId) => {

        const success = await deleteSelectedItemShopInventory(itemId);

        if (success) {
            isDeleted.value = true;
            emit('deleted');
        }
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(() => props.visible, (visible) => {
        if (visible) {
            isDeleted.value = false;
            shopError.value = null;
        }
    });

</script>

<template>

    <BaseModal
        :visible="visible"
        :title="isDeleted ? 'Objet retiré du magasin' : 'Retirer cet objet du magasin ?'"
        close-label="Fermer la confirmation de retrait"
        @close="$emit('close')"
    >

        <p v-if="shopError && !isDeleted" class="delete-error" role="alert">{{ shopError }}</p>

        <div v-if="isDeleted" class="delete-success" role="status" aria-live="polite">

            <p>L'objet a été retiré du magasin. L'objet du jeu et les exemplaires des joueurs ne sont pas supprimés.</p>

            <button class="cancel-modal" @click="$emit('close')">
                Fermer
            </button>

        </div>

        <template v-else>

            <div class="text-container">

                <p class="delete-text">Voulez-vous vraiment retirer cet objet du magasin ?</p>

                <p class="delete-text"><b>"{{ props.itemName }}"</b></p>

                <p class="delete-text">L'objet restera dans le jeu et dans les inventaires des joueurs qui le possèdent.</p>

            </div>

            <div class="buttons-modal-container">

                <button type="button" title="Retirer du magasin" class="confirm-modal" @click="handleConfirmDelete(props.itemId)" :disabled="isMutating">
                    {{ isMutating ? 'Retrait...' : 'Retirer du magasin' }}
                </button>

                <button type="button" title="Annuler" class="cancel-modal" @click="$emit('close')" :disabled="isMutating">
                    Non
                </button>

            </div>

        </template>

    </BaseModal>

</template>

<style scoped>

    .delete-error {
        color: #b91c1c;
        font-weight: 700;
    }

</style>
