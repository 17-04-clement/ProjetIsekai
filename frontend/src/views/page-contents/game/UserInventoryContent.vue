<script setup>

    // Importation des fonctions et variables nécessaires depuis Vue.
    import { ref, nextTick, onMounted, onUnmounted } from 'vue';

    // Importation du/des composable(s) pour le composant.
    import { useUserInventory } from '@/composables/profile/useUserInventory';

    // Importation du/des composant(s) utilisé(s) dans ce composant.
    import InventoryWrapper from '@/components/game/InventoryWrapper.vue';

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        userInventory,
        loading,
        error,
        loadUserInventory,
        itemSelected,
        getSelectedUserInventoryItem,
        sellItemFromInventory
    } = useUserInventory();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const quantityToRemove = ref(1);
    const quantityInputRef = ref(null);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    const handleQuantityInput = (event) => { // Nettoie la saisie (clavier ou copier-coller) et bloque la valeur entre 1 et le stock max

        const cleaned = event.target.value.replace(/\D/g, '');

        if (cleaned === '') {
            quantityToRemove.value = null;
            event.target.value = '';
            return;
        }

        const maxQty = itemSelected.value?.quantity || 1;
        let num = parseInt(cleaned, 10);

        if (num > maxQty) {
            num = maxQty;
        }

        quantityToRemove.value = num;
        event.target.value = String(num);
    };

    const handleQuantityBlur = (event) => { // Quand l'utilisateur quitte le champ : on s'assure que la valeur vaut au moins 1
        if (!quantityToRemove.value || quantityToRemove.value < 1) {
            quantityToRemove.value = 1;
            event.target.value = '1';
        }
    };

    const handleSelect = async (item) => {

        closeConfirmModal();

        if (!item) {
            itemSelected.value = null;
            quantityToRemove.value = 1;
            return;
        }

        if (itemSelected.value && itemSelected.value.item_id === item.item_id) {
            itemSelected.value = null;
            quantityToRemove.value = 1;
            return;
        }

        await getSelectedUserInventoryItem(item.item_id);

        quantityToRemove.value = 1;
    };

    const handleRemoveQuantity = async (itemId, quantity) => {

        const maxQty = itemSelected.value?.quantity || 1;
        const safeQuantity = Math.min(Math.max(1, Number(quantity) || 1), maxQty);
        const selectedItemId = itemSelected.value?.item_id;

        await sellItemFromInventory(itemId, safeQuantity);

        quantityToRemove.value = 1;

        await loadUserInventory();

        if (selectedItemId === itemId) {

            const itemExists = userInventory.value.some(item => item.item_id === itemId);

            if (itemExists) {
                await getSelectedUserInventoryItem(itemId);
            } else {
                itemSelected.value = null;
                quantityToRemove.value = 1;
            }
        }
    };

    const handleDelete = async (itemId) => {

        const goldToEarn = itemSelected.value?.quantity || 0;

        await sellItemFromInventory(itemId, goldToEarn);

        quantityToRemove.value = 1;

        await loadUserInventory();

        itemSelected.value = null;
    };

    const confirmModal = ref({
        isOpen: false,
        actionType: null, // 'remove' ou 'delete'
        title: '',
        message: ''
    });

    const openConfirmModal = async (type) => {

        if (!itemSelected.value) return;

        if (type === 'remove') {

            quantityToRemove.value = 1;
            confirmModal.value = {
                isOpen: true,
                actionType: 'remove',
                title: `Vendre « ${itemSelected.value.name} »`,
                message: 'Indiquez la quantité à vendre. Chaque unité rapporte une pièce d’or :'
            };

            await nextTick();

            quantityInputRef.value?.focus();
            quantityInputRef.value?.select();

        } else if (type === 'delete') {

            confirmModal.value = {
                isOpen: true,
                actionType: 'delete',
                title: 'Vendre toute la pile',
                message: `Vendre « ${itemSelected.value.name} » (x${itemSelected.value.quantity}) contre une pièce d’or par unité ?`
            };
        }
    };

    const closeConfirmModal = () => {
        confirmModal.value.isOpen = false;
    };

    const executeConfirmedAction = async () => {

        if (!itemSelected.value) return;

        const itemId = itemSelected.value.item_id;
        const type = confirmModal.value.actionType;

        closeConfirmModal();

        try {

            if (type === 'remove') {

                await handleRemoveQuantity(itemId, quantityToRemove.value);

            } else if (type === 'delete') {

                await handleDelete(itemId);
            }

        } catch {
            confirmModal.value.isOpen = true;
        };
    };

    const handleKeydown = (event) => {

        if (event.key !== 'Escape') return;

        if (confirmModal.value.isOpen) {
            closeConfirmModal();
            return;
        }

        if (itemSelected.value) {
            itemSelected.value = null;
            quantityToRemove.value = 1;
        }
    };

    // Déclaration de la gestion du cycle de vie du composant.
    onMounted(() => {
        window.addEventListener('keydown', handleKeydown);
    });

    onUnmounted(() => {
        window.removeEventListener('keydown', handleKeydown);
        itemSelected.value = null;
    });

</script>

<template>

    <!-- Contenu principal de la page inventaire de l'utilisateur de l'Isekai -->
    <main class="inventory-page"  @click="itemSelected = null; closeConfirmModal()">

        <header class="inventory-heading">

            <p class="inventory-eyebrow">Inventaire de l’aventurier</p>

            <h1>Votre Inventaire</h1>

            <p>Retrouvez les objets de l'isekai que vous avez récupérés</p>

        </header>

        <p v-if="loading" class="inventory-message" role="status">Le grimoire s’ouvre…</p>

        <section v-else-if="error" class="inventory-message inventory-error" role="alert">

            <h2>L'inventaire est momentanément inaccessible</h2>

            <p>{{ error.response?.data?.message || error.message || error }}</p>

            <button type="button" class="inventory-return" @click="loadUserInventory">Réessayer</button>

        </section>

        <section v-else class="inventory-user-content" aria-label="Votre inventaire de jeu">

            <div class="inventory-content" aria-label="Votre inventaire de jeu">

                <InventoryWrapper
                    :userInventory="userInventory"
                    :itemSelected="itemSelected"
                    @select-item="handleSelect"
                />

            </div>

            <div v-if="itemSelected" class="item-detail-panel" @click.stop>

                <template v-if="!confirmModal.isOpen">

                    <button type="button" class="close-panel-btn" @click="itemSelected = null;" aria-label="Fermer">✕</button>

                    <h2 class="item-detail-title">Détails de l'objet sélectionné</h2>

                    <div class="item-detail-info">

                        <p><img :src="itemSelected.image_url" :alt="itemSelected.name" width="50" height="50"></p>

                        <p>Nom : {{ itemSelected.name }}</p>

                        <p>Description : {{ itemSelected.description }}</p>

                        <p>Quantité : {{ itemSelected.quantity }}</p>

                    </div>

                    <div class="item-detail-actions">

                        <button
                            v-if="itemSelected.quantity > 1"
                            type="button"
                            class="button-remove-quantity"
                            @click="openConfirmModal('remove')"
                        >
                            Vendre une partie de la pile
                        </button>

                        <button
                            type="button"
                            class="button-delete-item-inventory"
                            @click="openConfirmModal('delete')"
                        >
                            Vendre toute la pile
                        </button>

                        <small class="inventory-prompt">Chaque objet vendu rapporte 1 pièce d'or.</small>

                    </div>

                </template>

                <div v-else class="panel-confirm-view">

                    <h3 class="confirm-title">{{ confirmModal.title }}</h3>

                    <p class="confirm-message">{{ confirmModal.message }}</p>

                    <div v-if="confirmModal.actionType === 'remove'" class="confirm-quantity-wrapper">

                        <label for="quantityToRemove" class="quantity-label">Quantité à retirer (max : {{ itemSelected.quantity }}) :</label>
                        <input
                            ref="quantityInputRef"
                            type="text"
                            inputmode="numeric"
                            :value="quantityToRemove ?? ''"
                            @input="handleQuantityInput"
                            @blur="handleQuantityBlur"
                            @keyup.enter="executeConfirmedAction"
                            id="quantityToRemove"
                            name="quantityToRemove"
                            class="quantity-input"
                            placeholder="Quantité à retirer"
                        />

                    </div>

                    <div class="confirm-actions">

                        <button
                            type="button"
                            class="btn-cancel"
                            @click="closeConfirmModal"
                        >
                            Annuler
                        </button>

                        <button
                            type="button"
                            :disabled="confirmModal.actionType === 'remove' && (!quantityToRemove || quantityToRemove < 1 || quantityToRemove > itemSelected?.quantity)"
                            :class="confirmModal.actionType === 'delete' ? 'btn-confirm-danger' : 'btn-confirm-warning'"
                            @click="executeConfirmedAction"
                        >
                            Confirmer
                        </button>

                    </div>

                </div>

            </div>

        </section>

        <router-link class="inventory-return" :to="{ name: 'isekai-game' }">Retour à l’aventure</router-link>

    </main>

</template>

<style scoped>

    .inventory-page {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        min-height: 100vh;
        padding: 8px;
        background: linear-gradient(rgb(0 0 0 / 40%), rgb(0 0 0 / 40%)), #050609 url(/images/PaysageIsekai_4.jpg) center / cover fixed no-repeat;
        color: #fff;
        text-align: center;
        gap: 16px;
    }

    .inventory-heading, .inventory-message {
        width: min(1000px, 100%);
    }

    .inventory-heading {
        padding: 12px;
        border: 1px solid rgb(255 255 255 / 25%);
        border-radius: 18px;
        background: rgb(0 0 0 / 78%);
    }

    .inventory-heading h1 {
        margin: 8px 0;
        color: #ffe5a3;
    }

    .inventory-eyebrow {
        color: #ffb700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
    }

    .inventory-user-content {
        width: 100%;
        flex: 1;
        display: grid;
        grid-template-columns: 1fr minmax(auto, 1000px) 1fr;
        align-items: stretch;
    }

    .inventory-content {
        grid-column: 2;
        overflow-y: auto;
        background-color: rgb(26, 26, 26);
        border-radius: 10px;
        border: 1px solid aliceblue;
        padding: 12px;
    }

    .item-detail-panel {
        grid-column: 3;
        justify-self: start;
        width: min(320px, 100%);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        background-color: rgb(26, 26, 26);
        border-radius: 10px;
        border: 1px solid aliceblue;
        padding: 10px;
        font-family: cursive;
    }

    .item-detail-title {
        margin-bottom: 10px;
        color: #ffe5a3;
    }

    .item-detail-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
    }

    .item-detail-info img {
        display: block;
        margin: 0px auto 0px auto;
        border-radius: 10px;
        background: rgb(255 255 255 / 8%);
        object-fit: contain;
        filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5));
    }

    .item-detail-info p {
        display: flex;
        height: 60px;
        max-height: 75px;
        overflow-y: auto;
        background-color: rgb(255 255 255 / 8%);
        padding: 4px;
        margin: 4px 0;
        flex-direction: column;
        justify-content: center;
        align-items: stretch;
    }

    .item-detail-actions {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-top: 12px;
    }

    .quantity-input {
        width: 80%;
        margin: 10px auto;
        padding: 8px;
        border: 1px solid #444;
        border-radius: 5px;
        background-color: #111;
        color: #fff;
        text-align: center;
    }

    .button-remove-quantity {
        width: 80%;
        margin: 10px auto;
        padding: 8px 16px;
        background-color: #f39c12;
        color: #fff;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        transition: background-color 0.3s ease;
    }

    .button-remove-quantity:hover, .button-remove-quantity:focus-visible {
        background-color: #e67e22;
    }

    .button-remove-quantity:disabled {
        background-color: #7f8c8d;
        opacity: 0.5;
        cursor: not-allowed;
    }

    .button-delete-item-inventory {
        width: 80%;
        margin: 10px auto;
        padding: 8px 16px;
        background-color: #e74c3c;
        color: #fff;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        transition: background-color 0.3s ease;
    }

    .button-delete-item-inventory:hover, .button-delete-item-inventory:focus-visible {
        background-color: #c0392b;
    }

    .inventory-prompt {
        font-size: 0.85rem;
        color: #ccc;
        margin-top: 8px;
    }

    .inventory-message {
        box-sizing: border-box;
        padding: 24px;
        border: 1px solid rgb(255 255 255 / 25%);
        border-radius: 16px;
        background: rgb(0 0 0 / 78%);
    }

    .inventory-error {
        border-color: rgb(255 135 135 / 70%);
    }

    .inventory-return {
        display: inline-block;
        padding: 10px 16px;
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 8px;
        background: rgb(0 0 0 / 65%);
        color: #fff;
        text-decoration: none;
    }

    .inventory-return:hover, .inventory-return:focus-visible {
        background: rgb(255 255 255 / 18%);
    }

    .panel-confirm-view {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        height: 100%;
        padding: 10px 0;
        gap: 16px;
    }

    .confirm-title {
        margin: 0 0 10px;
        color: #ffe5a3;
        font-size: 1.2rem;
    }

    .confirm-message {
        margin: 0 0 20px;
        color: #e2e2e2;
        line-height: 1.4;
    }

    .confirm-actions {
        display: flex;
        gap: 12px;
        justify-content: center;
    }

    .confirm-actions button {
        flex: 1;
        padding: 10px 14px;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
    }

    .close-panel-btn {
        width: 20%;
        margin: 0px;
        padding: 4px;
        display: flex;
        flex-direction: row;
        justify-content: center;
        background: #2a2a2e;
        color: #fff;
        border: 1px solid #555;
        align-self: flex-end;
    }

    .btn-cancel {
       background: #2a2a2e;
       color: #fff;
       border: 1px solid #555;
    }

    .btn-confirm-warning {
        background: #ffb700;
        color: #111;
        border: none;
    }

    .btn-confirm-danger {
        background: #dc3545;
        color: #fff;
        border: none;
    }

    @media (max-width: 1500px) {

        .inventory-user-content {
            display: flex;
            justify-content: center;
        }

        .inventory-content {
            width: min(1000px, 100%);
        }

        .item-detail-panel {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: min(400px, 90vw);
            height: auto;
            max-height: 85vh;
            overflow-y: auto;
            z-index: 9999;
            box-shadow: 0 0 0 100vmax rgba(0, 0, 0, 0.8);
        }
    }

</style>
