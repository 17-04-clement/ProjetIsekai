<script setup>

    // Importation des fonctions et variables nécessaires depuis Vue.
    import { ref, computed, watch, onMounted, onUnmounted } from 'vue';

    // Importation du/des composable(s) pour le composant.
    import { useUserInventory } from '@/composables/profile/useUserInventory';

    // Importation du/des composant(s) utilisé(s) dans ce composant.
    import InventoryWrapper from '@/components/game/InventoryWrapper.vue';

    // Importation de la/des fonction(s) utilitaire(s)
    import { normalizeInventory } from '@/utils/helpers.js';

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        userInventory,
        loading,
        error,
        loadUserInventory,
        itemSelected,
        getSelectedUserInventoryItem,
        useItemFromInventory,
    } = useUserInventory();

    // Déclaration des constantes pour la notification (toast) et du délai anti-spam.
    let feedbackTimer = null;
    let cooldownTimer = null;
    const COOLDOWN_MS = 1500; // Durée de 1.5 seconde pour le bouton et le toast

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const feedback = ref({ type: '', message: '' });
    const isUsingItem = ref(false);
    const confirmModal = ref({
        isOpen: false,
    });

    // Déclaration de la/des propriété(s) calculée(s)
    const formattedInventory = computed(() =>
        normalizeInventory(userInventory.value, 'user')
    );

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    const closeToast = () => {
        clearTimeout(feedbackTimer);
        feedback.value = { type: '', message: '' };
    };

    const showToast = (type, message) => {

        clearTimeout(feedbackTimer);

        // Si un toast est déjà visible, on le vide brièvement pour relancer l'animation
        if (feedback.value.message) {

            feedback.value = { type: '', message: '' };
            setTimeout(() => {
                feedback.value = { type, message };
                feedbackTimer = setTimeout(closeToast, COOLDOWN_MS);
            }, 50); // 50ms suffisent pour déclencher la transition Vue

        } else {
            feedback.value = { type, message };
            feedbackTimer = setTimeout(closeToast, COOLDOWN_MS);
        }
    };

    const handleSelect = async (item) => {

        confirmModal.value.isOpen = false;

        if (!item) {
            itemSelected.value = null;
            return;
        }

        if (itemSelected.value && itemSelected.value.item_id === item.item_id) {
            itemSelected.value = null;
            return;
        }

        await getSelectedUserInventoryItem(item.item_id);
    };

    const handleUseItem = async (quantity = 1) => {

        if (!itemSelected.value || isUsingItem.value) return;

        isUsingItem.value = true;

        try {

            const result = await useItemFromInventory(itemSelected.value.item_id, quantity);

            if (!result.success) {
                showToast('error', result.message);
                return;
            }

            const { experience_gained, levels_gained, progress } = result.data;

            let message = `+${experience_gained} XP ajoutés à votre aventurier !`;

            if (levels_gained > 0) {
                message += ` Niveau ${progress.level} atteint !`;
            }

            showToast('success', message);

        } finally {
            // On attend la fin du délai avant de réactiver le bouton
            clearTimeout(cooldownTimer);
            cooldownTimer = setTimeout(() => { isUsingItem.value = false; }, COOLDOWN_MS);
        }
    };

    const handleKeydown = (event) => {

        if (event.key !== 'Escape') return;

        if (confirmModal.value.isOpen) {
            confirmModal.value.isOpen = false;
            return;
        }

        if (itemSelected.value) {
            itemSelected.value = null;
        }
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(() => itemSelected.value?.item_id, (newId, oldId) => { // Réinitialise le délai d'attente si l'objet sélectionné change ou si le panneau se ferme
        if (newId !== oldId) {
            clearTimeout(cooldownTimer);
            isUsingItem.value = false;
        }
    });

    // Déclaration de la gestion du cycle de vie du composant.
    onMounted(() => {
        window.addEventListener('keydown', handleKeydown);
    });

    onUnmounted(() => {
        window.removeEventListener('keydown', handleKeydown);
        clearTimeout(feedbackTimer);
        clearTimeout(cooldownTimer);
        itemSelected.value = null;
    });

</script>

<template>

    <!-- Notification Toast flottante -->
    <Transition name="toast">

        <div v-if="feedback.message" :class="['toast-notification', `toast-${feedback.type}`]" role="status" @click.stop>

            <span>{{ feedback.type === 'success' ? '✨' : '⚠️' }}</span>

            <span>{{ feedback.message }}</span>

            <button type="button" class="toast-close" @click="closeToast" aria-label="Fermer">✕</button>

        </div>

    </Transition>

    <!-- Contenu principal de la page inventaire de l'utilisateur de l'Isekai -->
    <main class="inventory-page"  @click="itemSelected = null;">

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

            <div v-if="itemSelected" class="item-detail-panel" @click.stop>

                <template v-if="!confirmModal.isOpen">

                    <button type="button" class="close-panel-btn" @click="itemSelected = null;" aria-label="Fermer">✕</button>

                    <h2 class="item-detail-title">Détails de l'objet sélectionné</h2>

                    <div class="item-detail-info">

                        <p><img :src="itemSelected.image_url" :alt="itemSelected.name" width="50" height="50"></p>

                        <p>Nom : {{ itemSelected.name }}</p>

                        <p>Description : {{ itemSelected.description }}</p>

                        <p>Quantité possédé : {{ itemSelected.quantity }}</p>

                    </div>

                    <template v-if="itemSelected.effect_type === 'grant_experience'">

                        <div class="item-detail-actions">

                            <button
                                class="button-use-potion-inventory"
                                type="button"
                                :disabled="isUsingItem"
                                @click="handleUseItem(1)"
                            >
                                {{ isUsingItem ? 'Patientez...' : 'Utiliser/Boire la potion' }}
                            </button>

                            <button
                                v-if="itemSelected.quantity > 1"
                                class="button-use-potion-inventory"
                                type="button"
                                :disabled="isUsingItem"
                                @click="handleUseItem(itemSelected.quantity)"
                            >
                                {{ isUsingItem ? 'Patientez...' : `Tout utiliser (${itemSelected.quantity})` }}
                            </button>

                        </div>

                    </template>

                </template>

            </div>

            <div class="inventory-content" aria-label="Votre inventaire de jeu">

                <InventoryWrapper
                    :inventory="formattedInventory"
                    :itemSelected="itemSelected"
                    @select-item="handleSelect"
                />

            </div>

        </section>

        <router-link class="inventory-return" :to="{ name: 'isekai-game' }">Retour à l’aventure</router-link>

    </main>

</template>

<style scoped>

    .toast-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px 16px;
        border-radius: 10px;
        border: 1px solid rgb(255 255 255 / 40%);
        color: #fff;
        box-shadow: 0 4px 16px rgb(0 0 0 / 50%);
    }

    .toast-success {
        background: rgb(30 110 60 / 95%);
    }

    .toast-error {
        background: rgb(150 40 40 / 95%);
    }

    .toast-close {
        background: none;
        border: none;
        color: inherit;
        cursor: pointer;
    }

    .toast-enter-active, .toast-leave-active {
        transition: all 0.15s ease;
    }

    .toast-enter-from, .toast-leave-to {
        opacity: 0; transform: translateX(30px);
    }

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
        max-height: 700px;
        overflow-y: auto;
        grid-column: 2;
        background-color: rgb(26, 26, 26);
        border-radius: 10px;
        border: 1px solid aliceblue;
        padding: 12px;
    }

    .item-detail-panel {
        max-height: 700px;
        grid-column: 1;
        justify-self: start;
        width: 100%;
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
        height: 70px;
        max-height: 75px;
        overflow-y: auto;
        background-color: rgb(255 255 255 / 8%);
        padding: 4px;
        margin: 4px 0;
        flex-direction: column;
        justify-content: space-around;
        align-items: stretch;
    }

    .button-use-potion-inventory {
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

    .button-use-potion-inventory:hover {
        background-color: #e67e22;
    }

    .button-use-potion-inventory:disabled {
        background-color: #555;
        color: #999;
        border-color: #777;
        opacity: 0.6;
        cursor: not-allowed;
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
