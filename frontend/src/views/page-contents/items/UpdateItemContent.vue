<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref, watch } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useAdminUpdateItem } from '@/composables/items/useAdminUpdateItem.js';

    // Importation du/des composant(s) utilisé(s) dans le composant.
    import BaseModal from '@/components/BaseModal.vue';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const route = useRoute();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        form,
        error,
        success,
        isLoading,
        isLoaded,
        isSubmitting,
        imagePreviewUrl,
        setImageFile,
        loadItem,
        updateItem,
        clearMessages
    } = useAdminUpdateItem();
    
    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const isSuccessModalVisible = ref(false);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    async function submitItemUpdate() {
        isSuccessModalVisible.value = false;
        const updated = await updateItem(route.params.id);
        isSuccessModalVisible.value = updated;
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(() => route.params.id,
        (itemId) => {
            if (itemId) loadItem(itemId);
        },
        { immediate: true }
    );

</script>

<template>

    <!-- Contenu principal de la page de modification d'un objet -->
    <main>

        <section class="section-formulaire">

            <p v-if="isLoading" role="status">Chargement d'un objet…</p>

            <p v-if="error && !isLoaded" class="error-item-message" role="alert">
                {{ error }}
                <button type="button" @click="loadItem(route.params.id)">Réessayer</button>
            </p>

            <BaseModal
                :visible="isSuccessModalVisible"
                title="Objet modifié"
                close-label="Fermer la confirmation"
                @close="isSuccessModalVisible = false"
            >

                <p class="success-modal-message" role="status" aria-live="polite">{{ success }}</p>

                <button class="success-modal-button" type="button" @click="isSuccessModalVisible = false">Fermer</button>

            </BaseModal>

            <!-- Formulaire de modification d'un objet -->
            <form v-if="isLoaded" @submit.prevent="submitItemUpdate" class="form-update-item">

                <div class="form-update-item-container">

                    <!-- Données de l'objet -->
                    <div class="update-item-container">

                        <div class="slug">

                            <label class="required" for="item_slug">Slug de l'objet : </label>

                            <input
                                v-model="form.slug"
                                class="input-form"
                                type="text"
                                @input="clearMessages"
                                id="item_slug"
                                name="item_slug"
                                maxlength="64"
                                pattern="[a-z0-9]+(_[a-z0-9]+)*"
                                title="Utilisez uniquement des minuscules, des chiffres et des tirets bas."
                                placeholder="Ex. : shard_ice_golem"
                                required
                            >

                        </div>

                        <div class="nom">

                            <label class="required" for="item_name">Nom de l'objet : </label>

                            <input
                                v-model="form.name"
                                class="input-form"
                                type="text"
                                @input="clearMessages"
                                id="item_name"
                                name="item_name"
                                maxlength="100"
                                placeholder="Ex. : Éclat de Golem de Glace"
                                required
                            >

                        </div>

                        <div class="type">

                            <label class="required" for="item_type">Type d'objet : </label>

                            <select
                                v-model="form.type"
                                class="input-form"
                                @change="clearMessages"
                                id="item_type"
                                name="item_type"
                                required
                            >

                                <option value="">-- Sélectionnez un type --</option>

                                <option value="Ressource">Ressources</option>

                                <option value="Arme">Arme</option>

                                <option value="Potion">Potion</option>

                                <option value="Nourriture">Nourriture</option>

                            </select>

                        </div>

                        <div v-if="form.type === 'Potion'" class="item-effect-fields">

                            <label class="required" for="item_effect_type">Effet de la potion :</label>

                            <select
                                v-model="form.effect_type"
                                class="input-form"
                                @change="clearMessages"
                                id="item_effect_type"
                                name="item_effect_type"
                                required
                            >

                                <option value="">-- Sélectionnez un type --</option>

                                <option value="grant_experience">Experience utilisable</option>

                                <option value="combat_potion_hp">Potion de vie en combat</option>

                                <option value="combat_potion_mana">Potion de mana en combat</option>

                            </select>

                            <label class="required" for="item_effect_value">Valeur de l'effet :</label>

                            <input
                                id="item_effect_value"
                                v-model.number="form.effect_value"
                                class="input-form"
                                @input="clearMessages"
                                type="number"
                                min="1"
                                max="4294967295"
                                step="1"
                                required
                            >

                        </div>

                        <div class="prix-de-vente">

                            <label for="shop-item-new-sell-price">Prix de vente (pièces d’or 🪙)</label>

                            <input
                                id="shop-item-new-sell-price"
                                v-model.number="form.sell_price"
                                class="input-form"
                                @input="clearMessages"
                                type="number"
                                min="0"
                                max="4294967295"
                                step="1"
                                required
                            >

                        </div>

                        <div class="description">

                            <label class="required" for="item_description">Description de l'objet : </label>

                            <textarea
                                v-model="form.description"
                                class="input-form"
                                @input="clearMessages"
                                id="item_description"
                                name="item_description"
                                rows="4"
                                maxlength="1000"
                                placeholder="Ex. : Un objet rare laissé par..."
                                required
                            >
                            </textarea>

                        </div>

                        <div class="image">

                            <label class="image-label" for="item_image">Remplacer l’image de l'objet (facultatif) : </label>

                            <input
                                class="input-form"
                                type="file"
                                ref="imageInput"
                                id="item_image"
                                name="image"
                                accept="image/jpeg,image/png,image/webp"
                                @change="setImageFile"
                            >

                            <img
                                v-if="form.imageUrl"
                                class="item-image"
                                :src="form.imageUrl"
                                alt="Image actuelle de l'objet"
                                width="150"
                                height="150"
                            >

                            <small class="image-text-small">L’image actuelle est conservée si tu n’en sélectionnes pas. JPEG, PNG ou WebP, 5 Mo maximum.</small>

                        </div>

                        <div v-if="imagePreviewUrl" class="image-preview">

                            <label class="image-preview-label">Aperçu de la nouvelle image sélectionnée : </label>

                            <img
                                class="item-image-preview"
                                :src="imagePreviewUrl"
                                alt="Aperçu de la nouvelle image sélectionnée"
                                width="150"
                                height="150"
                            >

                        </div>

                    </div>

                    <p v-if="error" class="error-item-message" role="alert">{{ error }}</p>

                    <div class="button-soumission">

                        <p class="submit-text">Vérifiez les informations avant de modifier cet objet.</p>

                        <button type="submit" class="submit-update-item-button" :disabled="isSubmitting">
                            {{ isSubmitting ? 'Modification en cours…' : 'Enregistrer les modifications' }}
                        </button>

                    </div>

                </div>

            </form>

        </section>

    </main>

</template>

<style scoped>

    .section-formulaire {
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }

    .form-update-item {
        height: 75vh;
        max-width: 600px;
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;
        background-image: linear-gradient(rgba(20, 30, 60, 0), rgba(20, 30, 60, 0)), url(/images/bois-fond-2.jpg);
        background-position: center;
        background-repeat: no-repeat;
        background-size: 100% 100%;
        border: 2px solid white;
        border-radius: 10px;
        overflow: auto;
    }

    .form-update-item-container {
        width: 100%;
        padding: 15px;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-evenly;
        gap: 5px;
    }

    .update-item-container {
        width: 80%;
        display: grid;
        grid-template-columns: 1fr;
        grid-gap: 10px;
    }

    label {
        color: aliceblue;
        font-weight: bold;
    }

    label.required::before {
        content: "* ";
        color: rgb(243, 4, 4);
    }

    .input-form, select, textarea {
        color: #f0f7ff;
        background: #0d0d0d;
        width: 100%;
        padding: 8px;
        margin-top: 8px;
        margin-bottom: 8px;
        border: 1px solid #aaa;
        text-align: center;
        border-radius: 20px;
    }

    input::placeholder, textarea::placeholder {
        color: #999;
        font-size: 14px;
        font-style: italic;
        opacity: 1;
    }

    .input-select {
        color: #f0f7ff;
    }

    textarea {
        resize: none;
    }

    .button-soumission {
        margin: 10px;
        width: 80%;
    }

    .submit-update-item-button {
        background: linear-gradient(90deg, rgb(12 51 200), rgb(67 173 9));
        margin-top: 15px;
    }

    .submit-update-item-button:hover {
        background: linear-gradient(90deg, rgb(67 173 9), rgb(12 51 200));
        transform: scale(1.05);
    }

    .submit-text {
        color: aliceblue;
        font-size: medium;
    }

    .error-item-message {
        margin: 0;
        padding: 10px 12px;
        border-radius: 8px;
        background: rgb(0 0 0 / 59%);
        border: 1px solid rgb(116 5 5 / 99%);
        color: #ee0000;
        font-size: 0.9rem;
        font-weight: 600;
    }

    .success-modal-message {
        color: green;
        margin: 0 0 16px;
        font-size: 1rem;
        font-weight: 600;
    }

    .success-modal-button {
        background: linear-gradient(90deg, #3498db, #8e44ad);
    }

    .submit-update-item-button:disabled {
        cursor: wait;
        opacity: 0.7;
    }

    .image {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 8px;
        align-items: center;
    }

    .item-image {
        max-width: 150px;
        object-fit: contain;
    }

    .image-label {
        grid-row: 1;
        grid-column: 1 / -1;
    }

    .image-text-small {
        color: aliceblue;
        grid-row: 3;
        grid-column: 1 / -1;
    }

    .image input#item_image {
        grid-row: 2;
        grid-column: 2;
    }

    .image-preview {
        display: grid;
        grid-template-columns: 1fr;
        gap: 8px;
        align-items: center;
        justify-items: center;
    }

    .item-image-preview {
        max-width: 150px;
        object-fit: contain;
    }

    @media (max-width: 640px) {

        .update-item-container {
            width: 100%;
        }

        .image {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
        }

        .image input#item_image {
            width: 100%;
        }

    }

</style>
