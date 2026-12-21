<script setup>

    // Importation des fonctions et variables nécessaires depuis Vue.
    import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue';

    // Importation du/des composable(s) pour le composant.
    import { useUserShopInventory } from '@/composables/game/useUserShopInventory';
    import { useUserGameInventory } from '@/composables/profile/useUserGameInventory';
    import { useUserIsekaiGame } from '@/composables/game/useUserIsekaiGame';

    // Importation du/des composant(s) utilisé(s) dans ce composant.
    import InventoryWrapper from '@/components/game/InventoryWrapper.vue';

    // Importation de la/des fonction(s) utilitaire(s)
    import { normalizeInventory } from '@/utils/helpers.js';

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        shopInventory,
        shopLoading,
        shopError,
        shopLoadError,
        isMutating,
        loadShopInventory,
        itemShopSelected,
        getSelectedItemShopInventory,
        buySelectedItemShopInventory
    } = useUserShopInventory();

    const {
        userInventory,
        loading,
        error,
        loadUserInventory,
        itemSelected,
        getSelectedUserInventoryItem,
        sellItemFromInventory
    } = useUserGameInventory();

    const {
        gold,
        loadGameProgress
    } = useUserIsekaiGame();

    let feedbackTimer = null;

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const shopChoice = ref(null);
    const feedback = ref({ type: '', message: '' }); // type: 'success' | 'error'
    const quantityToBuy = ref(1);
    const quantityInputRefBuy = ref(null);
    const confirmModalBuy = ref({
        isOpen: false,
        actionType: null, // 'buy'
        message: ''
    });
    const quantityToRemove = ref(1);
    const quantityInputRefSell = ref(null);
    const confirmModalSell = ref({
        isOpen: false,
        actionType: null, // 'remove' ou 'delete'
        title: '',
        message: ''
    });

    // Déclaration de la/des propriété(s) calculée(s)
    const formattedShopInventory = computed(() =>
        normalizeInventory(shopInventory.value, 'shop')
    );

    const formattedUserInventory = computed(() =>
        normalizeInventory(userInventory.value, 'user')
    );

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    const shopSellOrBuy = (choice) => {
        shopChoice.value = choice;
    }

    const backChoice = () => {
        shopChoice.value = null;
        resetShopPanel();
        resetSellPanel();
        closeToast();
    }

    const showToast = (type, message, duration = 3000) => {
        clearTimeout(feedbackTimer);
        feedback.value = { type, message };
        feedbackTimer = setTimeout(() => {
            feedback.value = { type: '', message: '' };
        }, duration);
    };

    const closeToast = () => {
        clearTimeout(feedbackTimer);
        feedback.value = { type: '', message: '' };
    };

    const resetShopPanel = () => {
        confirmModalBuy.value.isOpen = false;
        itemShopSelected.value = null;
        quantityToBuy.value = 1;
    };

    const resetSellPanel = () => {
        confirmModalSell.value.isOpen = false;
        itemSelected.value = null;
        quantityToRemove.value = 1;
    };

    const handleQuantityInputBuy = (event) => { // Nettoie la saisie (clavier ou copier-coller) et bloque la valeur entre 1 et le stock max

        const cleaned = event.target.value.replace(/\D/g, '');

        if (cleaned === '') {
            quantityToBuy.value = null;
            event.target.value = '';
            return;
        }

        let num = parseInt(cleaned, 10);

        quantityToBuy.value = num;
        event.target.value = String(num);
    };

    const handleQuantityBlurBuy = (event) => { // Quand l'utilisateur quitte le champ : on s'assure que la valeur vaut au moins 1

        if (!quantityToBuy.value || quantityToBuy.value < 1) {
            quantityToBuy.value = 1;
            event.target.value = '1';
        }
    };

    const handleSelectBuy = async (item) => {

        closeConfirmModalBuy();

        if (!item || (itemShopSelected.value && itemShopSelected.value.item_id === item.item_id)) {
            itemShopSelected.value = null;
            quantityToBuy.value = 1;
            return;
        }

        await getSelectedItemShopInventory(item.item_id);
    };

    const openConfirmModalBuy = async (type) => {

        if (!itemShopSelected.value) return;

        feedback.value = { type: '', message: '' };

        if (type === 'buy') {

            quantityToBuy.value = 1;
            confirmModalBuy.value = {
                isOpen: true,
                actionType: 'buy',
                message: 'Indiquez la quantité à acheter :'
            };

            await nextTick();

            quantityInputRefBuy.value?.focus();
            quantityInputRefBuy.value?.select();
        }
    };

    const closeConfirmModalBuy = () => {
        confirmModalBuy.value.isOpen = false;
    };

    const executeConfirmedActionBuy = async () => {

        if (!itemShopSelected.value || isMutating.value) return;

        const itemId = itemShopSelected.value.item_id;
        const itemName = itemShopSelected.value.name;
        const qty = quantityToBuy.value;

        closeConfirmModalBuy();
        clearTimeout(feedbackTimer);

        const success = await buySelectedItemShopInventory(itemId, { quantity: qty });

        if (success) {
            
            quantityToBuy.value = 1;

            await loadUserInventory();
            await loadGameProgress();

            showToast('success', `Achat confirmé : ${qty} x ${itemName} !`);

        } else {
            showToast('error', shopError.value || "Impossible d'effectuer cet achat.");
        }
    };

    const handleQuantityInputSell = (event) => { // Nettoie la saisie (clavier ou copier-coller) et bloque la valeur entre 1 et le stock max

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

    const handleQuantityBlurSell = (event) => { // Quand l'utilisateur quitte le champ : on s'assure que la valeur vaut au moins 1

        if (!quantityToRemove.value || quantityToRemove.value < 1) {
            quantityToRemove.value = 1;
            event.target.value = '1';
        }
    };

    const handleSelectSell = async (item) => {

        closeConfirmModalSell();

        if (!item || itemSelected.value && itemSelected.value.item_id === item.item_id) {
            itemSelected.value = null;
            quantityToRemove.value = 1;
            return;
        }

        await getSelectedUserInventoryItem(item.item_id);

        quantityToRemove.value = 1;
    };

    const handleRemoveQuantity = async (itemId, quantity) => {

        clearTimeout(feedbackTimer);

        feedback.value = { type: '', message: '' };
        confirmModalSell.value.isOpen = false;

        const maxQty = itemSelected.value?.quantity || 1;
        const safeQuantity = Math.min(Math.max(1, Number(quantity) || 1), maxQty);
        const selectedItemId = itemSelected.value?.item_id;

        await sellItemFromInventory(itemId, safeQuantity);

        quantityToRemove.value = 1;

        await loadUserInventory();
        await loadGameProgress();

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

        clearTimeout(feedbackTimer);

        feedback.value = { type: '', message: '' };
        confirmModalSell.value.isOpen = false;

        const qty = itemSelected.value?.quantity || 0;

        await sellItemFromInventory(itemId, qty);

        quantityToRemove.value = 1;

        await loadUserInventory();
        await loadGameProgress();

        itemSelected.value = null;
    };

    const openConfirmModalSell = async (type) => {

        if (!itemSelected.value) return;

        feedback.value = { type: '', message: '' };

        if (type === 'remove') {

            quantityToRemove.value = 1;
            confirmModalSell.value = {
                isOpen: true,
                actionType: 'remove',
                title: `Vendre « ${itemSelected.value.name} »`,
                message: 'Indiquez la quantité à vendre. Chaque objet vendu rapporte la moitié du prix de vente.'
            };

            await nextTick();

            quantityInputRefSell.value?.focus();
            quantityInputRefSell.value?.select();

        } else if (type === 'delete') {

            confirmModalSell.value = {
                isOpen: true,
                actionType: 'delete',
                title: 'Vendre toute la pile',
                message: `Vendre « ${itemSelected.value.name} » (x${itemSelected.value.quantity}) contre la moitié du prix de vente ?`
            };
        }
    };

    const closeConfirmModalSell = () => {
        confirmModalSell.value.isOpen = false;
    };

    const executeConfirmedActionSell = async () => {

        if (!itemSelected.value) return;

        const itemId = itemSelected.value.item_id;
        const itemName = itemSelected.value.name;
        const type = confirmModalSell.value.actionType;
        const qtySold = quantityToRemove.value;

        closeConfirmModalSell();

        clearTimeout(feedbackTimer);

        try {

            if (type === 'remove') {

                await handleRemoveQuantity(itemId, qtySold);

                showToast('success', `Vente confirmée : ${qtySold} x ${itemName} !`);

            } else if (type === 'delete') {

                await handleDelete(itemId);

                showToast('success', `Vente totale confirmée : ${itemName} !`);
            }

        } catch {

            confirmModalSell.value.isOpen = true;

            showToast('error', "Impossible d'effectuer cette vente.");
        };
    };

    const handleKeydown = (event) => {

        if (event.key !== 'Escape') return;

        if (confirmModalBuy.value.isOpen) {
            closeConfirmModalBuy();
            return;
        }

        if (itemShopSelected.value) {
            resetShopPanel();
        }

        if (confirmModalSell.value.isOpen) {
            closeConfirmModalSell();
            return;
        }

        if (itemSelected.value) {
            resetSellPanel();
        }
    };

    // Déclaration de la gestion du cycle de vie du composant.
    onMounted(() => {
        window.addEventListener('keydown', handleKeydown);
    });

    onUnmounted(() => {
        window.removeEventListener('keydown', handleKeydown);
        itemShopSelected.value = null;
        itemSelected.value = null;
        clearTimeout(feedbackTimer);
    });

</script>

<template>

    <!-- Notification Toast flottante -->
    <Transition name="toast">

        <div
            v-if="feedback.message"
            :class="['toast-notification', `toast-${feedback.type}`]"
            :role="feedback.type === 'error' ? 'alert' : 'status'"
        >

            <span class="toast-icon">{{ feedback.type === 'success' ? '✨' : '⚠️' }}</span>

            <span class="toast-text">{{ feedback.message }}</span>

            <button type="button" class="toast-close" @click="closeToast" aria-label="Fermer">✕</button>

        </div>

    </Transition>

    <!-- Contenu principal de la page d'inventaire du magasin du jeu -->
    <main class="shop-page">

        <header class="shop-heading">

            <p class="shop-eyebrow">Magasin de l'Isekai</p>

            <h1>Votre Magasin</h1>

            <p>Bienvenue au magasin pour vendre vos objets de l'Isekai, ou bien d'acheter des objets pour vos aventures, disponibles ici à prix abordable (ou pas...) !</p>

        </header>

        <div v-if="shopChoice == null" class="shop-choice-container">

            <button
                class="button-shop-buy"
                @click="shopSellOrBuy('buyItems')"
            >
                <span class="texte-diagonal">Acheter au magasin</span>
            </button>

            <button
                class="button-shop-sell"
                @click="shopSellOrBuy('sellItems')"
            >
                <span class="texte-diagonal">Vendre au magasin</span>
            </button>

        </div>

        <template v-if="shopChoice == 'buyItems'">

            <div class="user-gold">
                🪙 Votre quantité d'or : <span class="gold">{{ gold }}</span> pièces d'or 🪙
            </div>

            <p v-if="shopLoading" class="inventory-message" role="status">Le magasin ouvre ses portes...</p>

            <section v-else-if="shopLoadError" class="inventory-message inventory-error" role="alert">
            
                <h2>L'inventaire du magasin est momentanément inaccessible</h2>
                
                <p>{{ shopLoadError }}</p>
                
                <button type="button" class="shop-return" @click="loadShopInventory">Réessayer</button>

            </section>

            <section v-else class="shop-inventory-content" aria-label="Liste des objets du magasin">

                <div class="inventory-content" aria-label="L'inventaire du magasin">

                    <InventoryWrapper
                        :inventory="formattedShopInventory"
                        :itemSelected="itemShopSelected"
                        @select-item="handleSelectBuy"
                    />

                </div>

                <div v-if="itemShopSelected" class="item-buy-detail-panel" @click.stop>

                    <template v-if="!confirmModalBuy.isOpen">

                        <button type="button" class="close-panel-btn" @click="resetShopPanel" aria-label="Fermer">✕</button>

                        <h2 class="item-detail-title">Détails de l'objet sélectionné</h2>

                        <div class="item-detail-info">

                            <p><img :src="itemShopSelected.image_url" :alt="itemShopSelected.name" width="50" height="50"></p>

                            <p>Nom : {{ itemShopSelected.name }}</p>

                            <p>Description : {{ itemShopSelected.description }}</p>

                            <p>Prix : {{ itemShopSelected.price }} pièces d'or 🪙</p>

                        </div>

                        <div class="item-detail-actions">

                            <button
                                type="button"
                                class="button-buy-quantity"
                                @click="openConfirmModalBuy('buy')"
                            >
                                Acheter l'objet
                            </button>

                        </div>

                    </template>

                    <div v-else class="panel-confirm-view">

                        <h3 class="confirm-title">Voulez-vous acheter <span class="confirm-item-name">« {{ itemShopSelected.name }} »</span> ?</h3>

                        <p class="confirm-message">{{ confirmModalBuy.message }}</p>

                        <div v-if="confirmModalBuy.actionType === 'buy'">

                            <label for="quantityToBuy" class="quantity-label">Quantité à acheter :</label>
                            <input
                                ref="quantityInputRefBuy"
                                type="text"
                                inputmode="numeric"
                                :value="quantityToBuy ?? ''"
                                @input="handleQuantityInputBuy"
                                @blur="handleQuantityBlurBuy"
                                @keyup.enter="executeConfirmedActionBuy"
                                :disabled="isMutating"
                                id="quantityToBuy"
                                name="quantityToBuy"
                                class="quantity-input"
                                placeholder="Quantité à acheter"
                            />

                        </div>

                        <div class="confirm-actions">

                            <button
                                type="button"
                                class="btn-cancel"
                                :disabled="isMutating"
                                @click="closeConfirmModalBuy"
                            >
                                Annuler
                            </button>

                            <button
                                type="button"
                                class="btn-confirm-warning"
                                :disabled="isMutating"
                                @click="executeConfirmedActionBuy"
                            >
                                {{ isMutating ? 'Achat...' : 'Confirmer' }}
                            </button>

                        </div>

                    </div>

                </div>

            </section>

            <button class="button-back-choice" @click="backChoice">Retour...</button>

        </template>
        
        <template v-else-if="shopChoice == 'sellItems'">

            <div class="user-gold">
                🪙 Votre quantité d'or : <span class="gold">{{ gold }}</span> pièces d'or
            </div>

            <p v-if="loading" class="inventory-message" role="status">Le grimoire s’ouvre…</p>

            <section v-else-if="error" class="inventory-message inventory-error" role="alert">

                <h2>L'inventaire est momentanément inaccessible</h2>

                <p>{{ error.response?.data?.message || error.message || error }}</p>

                <button type="button" class="inventory-return" @click="loadUserInventory">Réessayer</button>

            </section>

            <section v-else class="inventory-user-content" aria-label="Votre inventaire de jeu">

                <div v-if="itemSelected" class="item-sell-detail-panel" @click.stop>

                    <template v-if="!confirmModalSell.isOpen">

                        <button type="button" class="close-panel-btn" @click="resetSellPanel" aria-label="Fermer">✕</button>

                        <h2 class="item-detail-title">Détails de l'objet sélectionné</h2>

                        <div class="item-detail-info">

                            <p><img :src="itemSelected.image_url" :alt="itemSelected.name" width="50" height="50"></p>

                            <p>Nom : {{ itemSelected.name }}</p>

                            <p>Description : {{ itemSelected.description }}</p>

                            <p>Quantité possédé : {{ itemSelected.quantity }}</p>

                        </div>

                        <div class="item-detail-actions">

                            <button
                                v-if="itemSelected.quantity > 1"
                                type="button"
                                class="button-remove-quantity"
                                @click="openConfirmModalSell('remove')"
                            >
                                Vendre une partie de la pile
                            </button>

                            <button
                                type="button"
                                class="button-delete-item-inventory"
                                @click="openConfirmModalSell('delete')"
                            >
                                Vendre toute la quantité
                            </button>

                            <small class="inventory-prompt">Chaque objet vendu rapporte la moitié du prix de vente de l'objet en pièce d'or.</small>

                        </div>

                    </template>

                    <div v-else class="panel-confirm-view">

                        <h3 class="confirm-title">{{ confirmModalSell.title }}</h3>

                        <p class="confirm-message">{{ confirmModalSell.message }}</p>

                        <p>Prix de vente de cet objet : {{ itemSelected.sell_price }} pièce d'or 🪙</p>

                        <div v-if="confirmModalSell.actionType === 'remove'">

                            <label for="quantityToRemove" class="quantity-label">Quantité à retirer (max : {{ itemSelected.quantity }}) :</label>
                            <input
                                ref="quantityInputRefSell"
                                type="text"
                                inputmode="numeric"
                                :value="quantityToRemove ?? ''"
                                @input="handleQuantityInputSell"
                                @blur="handleQuantityBlurSell"
                                @keyup.enter="executeConfirmedActionSell"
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
                                @click="closeConfirmModalSell"
                            >
                                Annuler
                            </button>

                            <button
                                type="button"
                                class="btn-confirm-warning"
                                :disabled="confirmModalSell.actionType === 'remove' && (!quantityToRemove || quantityToRemove < 1 || quantityToRemove > itemSelected?.quantity)"
                                @click="executeConfirmedActionSell"
                            >
                                Confirmer
                            </button>

                        </div>

                        <small>Si l'objet à un prix de vente de 1 pièce d'or, alors vous récupérer dans se cas 1 pièce d'or également</small>

                    </div>

                </div>

                <div class="inventory-content" aria-label="Votre inventaire de jeu">

                    <InventoryWrapper
                        :inventory="formattedUserInventory"
                        :itemSelected="itemSelected"
                        @select-item="handleSelectSell"
                    />

                </div>

            </section>

            <button class="button-back-choice" @click="backChoice">Retour...</button>

        </template>

        <router-link v-if="shopChoice == null" class="shop-return" :to="{ name: 'isekai-game' }">Retour à l’aventure</router-link>

    </main>

</template>

<style scoped>

    .shop-page {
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

    .shop-heading, .inventory-message{
        width: min(1000px, 100%);
    }

    .shop-heading {
        padding: 10px;
        border: 1px solid rgb(255 255 255 / 25%);
        border-radius: 18px;
        background: rgb(0 0 0 / 78%);
    }

    .shop-heading h1 {
        margin: 8px 0;
        color: #ffe5a3;
    }

    /* -------------- NOTIFICATION TOAST -------------- */
    .toast-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 280px;
        max-width: 420px;
        padding: 14px 18px;
        border-radius: 10px;
        background: rgba(20, 14, 10, 0.95);
        font-family: 'Georgia', serif;
        font-size: 1rem;
        font-weight: bold;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.75);
    }

    .toast-success {
        border: 2px solid #2ecc71;
        color: #a3f7bf;
    }

    .toast-error {
        border: 2px solid #e74c3c;
        color: #ff9b93;
    }

    .toast-text {
        flex: 1;
        text-align: left;
    }

    .toast-close {
        background: transparent;
        border: none;
        color: inherit;
        font-size: 1.1rem;
        cursor: pointer;
        opacity: 0.7;
        padding: 0 4px;
    }

    .toast-close:hover {
        opacity: 1;
    }

    /* Animation d'entrée et de sortie (Vue <Transition name="toast">) */
    .toast-enter-active,
    .toast-leave-active {
        transition: all 0.35s ease;
    }

    .toast-enter-from {
        opacity: 0;
        transform: translateX(40px);
    }

    .toast-leave-to {
        opacity: 0;
        transform: translateY(-20px);
    }

    .user-gold {
        width: min(1000px, 100%);
        display: flex;
        justify-content: center;
        align-items: center;
        background: rgba(0, 0, 0, 0.85);
        font-size: 15px;
        border: 2px solid rgb(255, 215, 0);
        border-radius: 8px;
        box-shadow: rgba(0, 0, 0, 0.5) 0px 4px 15px;
        text-align: center;
        padding: 10px;
        gap: 4px;
    }

    .gold {
        color: rgb(255, 215, 0);
        font-weight: bold;
        font-size: 18px;
    }

    .shop-eyebrow {
        color: #ffb700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
    }

    .shop-choice-container {
        width: min(1200px, 100%);
        display: flex;
        align-items: stretch;
        flex-direction: row;
        background: rgb(0 0 0 / 78%);
        padding: 12px;
        justify-content: center;
        border: 4px double rgb(141, 110, 99);
        flex: 1;
    }

    .button-shop-buy, .button-shop-sell {
        width: 100%;
        background: linear-gradient(#422d27, rgb(53 40 40 / 73%), rgb(28 21 21 / 74%));
        color: #d7ccc8;
        border: 4px double #8d6e63;
        margin: 5px;
        padding: 5px;
        font-family: 'Georgia', serif;
        font-size: 20px;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        box-shadow: 0 4px 0 #1b0000, 0 6px 10px rgba(0, 0, 0, 0.5);
        transition: all 0.2s ease;
        cursor: pointer;
        border-radius: 4px;
        position: relative;
        top: 0;
        outline: none
    }

    .button-shop-buy:hover, .button-shop-sell:hover {
        color: #ffcc33;
        border-color: #ffcc33;
        background-color: #3e2723;
        transform: translateY(1px);
        top: 2px;
    }

    .button-shop-buy:active, .button-shop-sell:active {
        transform: translateY(2px);
        box-shadow: inset 0 0 10px rgba(0,0,0,0.5);
        top: 4px;
    }

    .texte-diagonal {
        color: #ffffff;
        font-weight: bold;
        letter-spacing: 10px;
        display: inline-block;
        transform: rotate(50deg);
        white-space: nowrap;
    }

    .button-shop-buy:hover .texte-diagonal, .button-shop-sell:hover .texte-diagonal {
        color: #ffcc33;
    }

    .button-back-choice {
        background-color: #3e2723;
        color: #d7ccc8;
        border: 4px double #8d6e63; 
        padding: 10px 24px;
        font-family: 'Georgia', serif;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        box-shadow: 0 4px 0 #1b0000, 0 6px 10px rgba(0, 0, 0, 0.5);
        transition: all 0.2s ease;
        cursor: pointer;
        border-radius: 4px;
        position: relative;
        top: 0;
        outline: none
    }

    .button-back-choice:hover {
        background-color: #4e342e;
        color: #ffcc33;
        border-color: #ffcc33;
        box-shadow: 0 2px 0 #1b0000, 0 3px 6px rgba(0, 0, 0, 0.4);
        top: 2px;
    }

    .button-back-choice:active {
        box-shadow: 0 0 0 #1b0000;
        top: 4px;
    }

    .shop-inventory-content {
        width: 100%;
        flex: 1;
        display: grid;
        align-items: stretch;
        grid-template-columns: minmax(0px, 320px) 1000px minmax(0px, 320px);
        justify-content: center;
    }

    .inventory-content {
        max-height: 700px;
        grid-column: 2;
        overflow-y: auto;
        background-color: rgb(25 15 5);
        border-radius: 25px;
        border: 1px solid aliceblue;
        padding: 10px;
    }

    .item-buy-detail-panel {
        max-height: 700px;
        grid-column: 3;
        justify-self: start;
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        background-color: rgb(25 15 5);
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
        height: 70px;
        overflow-y: auto;
        background-color: rgb(255 255 255 / 8%);
        padding: 4px;
        margin: 4px 0;
        flex-direction: column;
        justify-content: space-around;
        align-items: stretch;
    }

    .item-detail-actions {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-top: 12px;
    }

    .quantity-input {
        background-color: #e0cda9;
        background-image: linear-gradient(to bottom, #e0cda9, #d4b483);
        color: #3e2723;
        border: 2px solid #5d4037;
        border-radius: 0px;
        padding: 5px;
        font-family: "Cinzel", serif, "Georgia", serif;
        font-weight: bold;
        font-size: 1em;
        text-align: center;
        box-shadow: inset 2px 2px 5px rgba(0,0,0,0.2);
        outline: none;
    }

    .quantity-input:focus {
        border-color: #ffcc33;
    }

    .button-buy-quantity {
        width: 100%;
        margin: 10px auto;
        transition: background-color 0.3s ease;
        background-color: rgb(93, 64, 55);
        color: rgb(255, 204, 51);
        border: 3px double rgb(141, 110, 99);
        border-radius: 0px;
        padding: 10px 20px;
        font-family: Cinzel, serif, Georgia, serif;
        font-weight: bold;
        text-transform: uppercase;
        box-shadow: rgba(0, 0, 0, 0.5) 0px 0px 5px inset, rgba(0, 0, 0, 0.3) 3px 3px 5px;
        cursor: pointer;
        text-shadow: black 1px 1px 2px;
    }

    .button-buy-quantity:hover, .button-buy-quantity:focus-visible {
        background-color: #e67e22;
    }

    .panel-confirm-view {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        height: 100%;
        gap: 16px;
    }

    .confirm-title {
        color: #ffe5a3;
        font-size: 1.2rem;
    }

    .confirm-item-name {
        display: flex;
        color: #ffb700;
        font-weight: bold;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    .confirm-message {
        color: #e2e2e2;
        line-height: 1.4;
    }

    .confirm-actions {
        display: flex;
        justify-content: center;
    }

    .confirm-actions button {
        flex: 1;
    }

    .quantity-label {
        display: inline-block;
        margin: 8px;
    }

    .btn-confirm-warning, .btn-cancel {
        padding: 10px 8px;
        font-family: "Cinzel", serif, "Georgia", serif;
        font-weight: bold;
        text-transform: uppercase;
        cursor: pointer;
        text-shadow: 1px 1px 2px black;
        box-shadow: inset 0 0 5px rgba(0,0,0,0.5), 2px 2px 4px rgba(0,0,0,0.3);
        transition: filter 0.2s;
    }

    .confirm-actions button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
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
        background-color: #c62828;
        color: #ef9a9a;
        border: 3px double #f44336;
        border-radius: 6px;
    }

    .btn-confirm-warning {
        background-color: #2e7d32;
        color: #a5d6a7;
        border: 3px double #4caf50;
        border-radius: 6px;
    }

    .btn-confirm-warning:hover, .btn-cancel:hover {
        filter: brightness(1.4);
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

    .shop-return {
        display: inline-block;
        padding: 10px 16px;
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 8px;
        background: rgb(0 0 0 / 65%);
        color: #fff;
        text-decoration: none;
    }

    .shop-return:hover, .shop-return:focus-visible {
        background: rgb(255 255 255 / 18%);
    }

    /* -------------- STYLE USER INVENTORY SELL -------------- */

    .inventory-user-content {
        width: 100%;
        flex: 1;
        display: grid;
        grid-template-columns: 1fr minmax(auto, 1000px) 1fr;
        align-items: stretch;
    }

    .item-sell-detail-panel {
        max-height: 700px;
        grid-column: 1;
        justify-self: start;
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        background-color: rgb(25 15 5);
        border-radius: 10px;
        border: 1px solid aliceblue;
        padding: 10px;
        font-family: cursive;
    }

    .button-remove-quantity {
        width: 100%;
        margin: 5px auto;
        transition: background-color 0.3s ease;
        background-color: rgb(93, 64, 55);
        color: rgb(255, 204, 51);
        border: 3px double rgb(141, 110, 99);
        border-radius: 0px;
        padding: 10px 20px;
        font-family: Cinzel, serif, Georgia, serif;
        font-weight: bold;
        text-transform: uppercase;
        box-shadow: rgba(0, 0, 0, 0.5) 0px 0px 5px inset, rgba(0, 0, 0, 0.3) 3px 3px 5px;
        cursor: pointer;
        text-shadow: black 1px 1px 2px;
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
        width: 100%;
        margin: 5px auto;
        transition: background-color 0.3s ease;
        background-color: rgb(93, 64, 55);
        color: rgb(255, 204, 51);
        border: 3px double rgb(141, 110, 99);
        border-radius: 0px;
        padding: 10px 20px;
        font-family: Cinzel, serif, Georgia, serif;
        font-weight: bold;
        text-transform: uppercase;
        box-shadow: rgba(0, 0, 0, 0.5) 0px 0px 5px inset, rgba(0, 0, 0, 0.3) 3px 3px 5px;
        cursor: pointer;
        text-shadow: black 1px 1px 2px;
    }

    .button-delete-item-inventory:hover, .button-delete-item-inventory:focus-visible {
        background-color: #c72614;
    }

    .inventory-prompt {
        font-size: 0.85rem;
        color: #ccc;
        margin-top: 8px;
    }

    @media (max-width: 1500px) {

        .shop-inventory-content {
            display: flex;
            justify-content: center;
        }

        .inventory-content {
            width: min(1000px, 100%);
        }

        .item-buy-detail-panel {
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

        .item-sell-detail-panel {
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

    @media (max-width: 900px){

        .button-shop-buy, .button-shop-sell {
            width: 50%;
            margin: 0px;
            padding: 0px;
            font-size: 10px;
        }

        .texte-diagonal {
            letter-spacing: 2px;
        }

    }

</style>
