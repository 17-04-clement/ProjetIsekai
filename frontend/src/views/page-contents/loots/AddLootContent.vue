<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref } from 'vue';

    // Importation du/des composable(s) pour le composant.
    import { useCreateLoot } from '@/composables/loots/useCreateLoot.js';

    // Importation du/des composant(s) utilisé(s) dans le composant.
    import BaseModal from '@/components/BaseModal.vue';

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const { form, error, success, isSubmitting, imagePreviewUrl, setImageFile, createLoot, clearMessages } = useCreateLoot();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const isSuccessModalVisible = ref(false);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    async function submitLoot() {
        isSuccessModalVisible.value = false;
        const created = await createLoot();
        isSuccessModalVisible.value = created;
    }

</script>

<template>

    <!-- Contenu principal de la page d'ajout de loot -->
    <main>

        <section class="section-formulaire">

            <BaseModal
                :visible="isSuccessModalVisible"
                title="Loot ajouté"
                close-label="Fermer la confirmation"
                @close="isSuccessModalVisible = false"
            >

                <p class="success-modal-message" role="status" aria-live="polite">{{ success }}</p>

                <button class="success-modal-button" type="button" @click="isSuccessModalVisible = false">Fermer</button>

            </BaseModal>

            <!-- Formulaire d'ajout d'un loot -->
            <form @submit.prevent="submitLoot" class="form-add-loot">

                <div class="form-add-loot-container">

                    <!-- Données du nouveau loot -->
                    <div class="add-loot-container">

                        <div class="slug">

                            <label class="required" for="loot_slug">Slug du loot : </label>

                            <input
                                v-model="form.slug"
                                class="input-form"
                                type="text"
                                @input="clearMessages"
                                id="loot_slug"
                                name="loot_slug"
                                maxlength="64"
                                pattern="[a-z0-9]+(_[a-z0-9]+)*"
                                title="Utilisez uniquement des minuscules, des chiffres et des tirets bas."
                                placeholder="Ex. : ice_golem"
                                required
                            >

                        </div>

                        <div class="nom">

                            <label class="required" for="loot_name">Nom du loot : </label>

                            <input
                                v-model="form.name"
                                class="input-form"
                                type="text"
                                @input="clearMessages"
                                id="loot_name"
                                name="loot_name"
                                maxlength="100"
                                placeholder="Ex. : Le golem de glace"
                                required
                            >

                        </div>

                        <div class="description">

                            <label class="required" for="loot_description">Description du loot : </label>
                            
                            <textarea
                                v-model="form.description"
                                class="input-form"
                                @input="clearMessages"
                                id="loot_description"
                                name="loot_description"
                                rows="4" maxlength="1000"
                                placeholder="Ex. : Un étrange loot de glace avec une température très glaciale..."
                                required
                            >
                            </textarea>

                        </div>

                        <div class="image">

                            <label class="required" for="loot_image">Image du loot :</label>

                            <input
                                class="input-form"
                                type="file"
                                ref="imageInput"
                                id="loot_image"
                                name="image"
                                accept="image/jpeg,image/png,image/webp"
                                @change="setImageFile"
                                required
                            >

                            <img
                                v-if="imagePreviewUrl"
                                class="loot-image-preview"
                                :src="imagePreviewUrl"
                                alt="Aperçu de l’image sélectionnée pour le loot"
                                width="150"
                                height="150"
                            >

                            <small>Formats acceptés : JPEG, PNG ou WebP. Taille maximale : 5 Mo.</small>

                        </div>

                    </div>

                    <p v-if="error" class="error-loot-message" role="alert">{{ error }}</p>

                    <!-- Soumission -->
                    <div class="button-soumission">

                        <p class="submit-text">Vérifiez les informations avant d’ajouter ce loot.</p>

                        <button type="submit" class="submit-add-loot-button" :disabled="isSubmitting">
                            {{ isSubmitting ? 'Création en cours…' : 'Ajouter le butin !' }}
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

    .form-add-loot {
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

    .form-add-loot-container {
        width: 100%;
        padding: 15px;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-evenly;
        gap: 5px;
    }

    .add-loot-container {
        width: 80%;
        display: grid;
        grid-template-columns: 1fr;
        grid-gap: 15px;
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

    .submit-add-loot-button {
        background: linear-gradient(90deg, rgb(12 51 200), rgb(67 173 9));
        margin-top: 15px;
    }

    .submit-add-loot-button:hover {
        background: linear-gradient(90deg, rgb(67 173 9), rgb(12 51 200));
        transform: scale(1.05);
    }

    .submit-text {
        color: aliceblue;
        font-size: medium;
    }

    .error-loot-message {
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

    .submit-add-loot-button:disabled {
        cursor: wait;
        opacity: 0.7;
    }

    .image {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 8px;
        align-items: center;
    }

    .image label {
        grid-row: 1;
        grid-column: 1 / -1;
    }

    .image img.loot-image-preview {
        grid-row: 2;
        grid-column: 1;
        max-width: 150px;
        object-fit: contain;
    }

    .image input#loot_image {
        grid-row: 2;
        grid-column: 2;
    }

    .image small {
        color: aliceblue;
        grid-row: 3;
        grid-column: 1 / -1;
    }

    @media (max-width: 640px) {

        .add-loot-container {
            width: 100%;
        }

        .image {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .image img.loot-image-preview {
            max-width: 150px;
        }

        .image input#loot_image {
            width: 100%;
        }

    }

</style>
