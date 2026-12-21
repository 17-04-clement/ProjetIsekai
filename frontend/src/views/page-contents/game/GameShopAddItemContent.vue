<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { computed, reactive, ref } from 'vue';

    // Importation du/des composable(s) pour le composant.
    import { useUserAllItems } from '@/composables/items/useUserAllItems.js';
    import { useUserShopInventory } from '@/composables/game/useUserShopInventory.js';

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        items,
        loading: itemsLoading,
        error: itemsError,
        loadItems
    } = useUserAllItems();

    const {
        shopInventory,
        shopLoading,
        shopError,
        shopLoadError,
        isMutating,
        loadShopInventory,
        addItemShopInventory
    } = useUserShopInventory({ isAdmin: true });

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const successMessage = ref('');
    const form = reactive({
        itemId: '',
        isAvailable: false
    });

    // Déclaration de la/des propriété(s) calculée(s)
    const availableItems = computed(() => {
        const shopItemIds = new Set(shopInventory.value.map((item) => Number(item.item_id)));
        return items.value.filter((item) => !shopItemIds.has(Number(item.id)));
    });
    const itemsErrorMessage = computed(() =>
        itemsError.value?.response?.data?.message || itemsError.value?.message || 'Une erreur est survenue lors du chargement des objets.'
    );

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    async function submitItem() {

        successMessage.value = '';

        const created = await addItemShopInventory({
            item_id: Number(form.itemId),
            is_available: form.isAvailable
        });

        if (!created) {
            return;
        }

        successMessage.value = "L'objet a été ajouté au magasin.";
        form.itemId = '';
        form.isAvailable = false;

        await loadShopInventory();
    };

</script>

<template>

    <main class="shop-add-page">

        <p v-if="itemsLoading || shopLoading" class="form-message" role="status">
            Chargement des objets…
        </p>

        <section v-else-if="itemsError" class="form-message form-error" role="alert">

            <p>{{ itemsErrorMessage }}</p>

            <button type="button" @click="loadItems">Réessayer</button>

        </section>

        <section v-else-if="shopLoadError" class="form-message form-error" role="alert">

            <p>{{ shopLoadError }}</p>

            <button type="button" @click="loadShopInventory">Réessayer</button>

        </section>

        <section v-else class="shop-add-content">

            <h2>Ajouter un objet existant au magasin</h2>

            <p v-if="shopError" class="form-error" role="alert">{{ shopError }}</p>

            <p v-if="successMessage" class="form-success" role="status" aria-live="polite">{{ successMessage }}</p>

            <form v-if="availableItems.length > 0" class="shop-add-form" @submit.prevent="submitItem">

                <label for="shop-item">Objet du jeu</label>

                <select id="shop-item" v-model="form.itemId" required :disabled="isMutating">

                    <option value="" disabled>Choisir un objet</option>

                    <option v-for="item in availableItems" :key="item.id" :value="String(item.id)">

                        {{ item.name }} ({{ item.slug }})

                    </option>

                </select>

                <label class="availability-label">
                    <input v-model="form.isAvailable" type="checkbox" :disabled="isMutating">
                    Rendre disponible à l’achat dès l’ajout
                </label>

                <button type="submit" class="submit-button" :disabled="isMutating || !form.itemId">
                    {{ isMutating ? 'Ajout en cours…' : 'Ajouter au magasin' }}
                </button>

            </form>

            <p v-else class="form-message">
                Tous les objets existants sont déjà associés au magasin.
            </p>

        </section>

    </main>

</template>

<style scoped>

    .shop-add-page {
        display: flex;
        justify-content: center;
        width: 100%;
    }

    .shop-add-content {
        width: min(625px, 100%);
        padding: 24px;
        border: 2px solid white;
        border-radius: 12px;
        background: url(/images/bois-fond-2.jpg) center / cover;
        color: aliceblue;
        text-align: center;
    }

    .shop-add-form {
        display: grid;
        gap: 12px;
        margin: 24px 0;
        text-align: left;
    }

    .shop-add-form input[type="number"],
    .shop-add-form select {
        width: 100%;
        padding: 10px;
        border: 1px solid #1875c2;
        border-radius: 8px;
        color: #f0f7ff;
        background: #0d0d0d;
    }

    .availability-label {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .submit-button,
    .form-message button {
        padding: 10px 16px;
        border: 0;
        border-radius: 8px;
        background: linear-gradient(90deg, rgb(12 51 200), rgb(67 173 9));
        color: white;
        cursor: pointer;
    }

    .submit-button:disabled {
        cursor: no-drop;
        opacity: 0.8;
    }

    .form-message,
    .form-error,
    .form-success {
        padding: 12px;
        border-radius: 8px;
    }

    .form-error {
        color: #fecaca;
        background: rgb(127 29 29 / 65%);
    }

    .form-success {
        color: #bbf7d0;
        background: rgb(20 83 45 / 65%);
    }

    .shop-add-content a {
        color: #ffe5a3;
    }

</style>
