<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref, watch } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useAdminUpdateDungeon } from '@/composables/dungeons/useAdminUpdateDungeon.js';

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
        loadDungeon,
        updateDungeon,
        clearMessages
    } = useAdminUpdateDungeon();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const isSuccessModalVisible = ref(false);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    async function submitDungeonUpdate() {
        isSuccessModalVisible.value = false;
        const updated = await updateDungeon(route.params.id);
        isSuccessModalVisible.value = updated;
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(() => route.params.id,
        (dungeonId) => loadDungeon(dungeonId),
        { immediate: true }
    );

</script>

<template>

    <!-- Contenu principal de la page de modification de donjon -->
    <main>

        <section class="section-formulaire">

            <p v-if="isLoading" role="status">Chargement du donjon…</p>

            <BaseModal
                :visible="isSuccessModalVisible"
                title="Donjon modifié"
                close-label="Fermer la confirmation"
                @close="isSuccessModalVisible = false"
            >
                <p class="success-modal-message" role="status" aria-live="polite">{{ success }}</p>
                
                <button class="success-modal-button" type="button" @click="isSuccessModalVisible = false">Fermer</button>

            </BaseModal>

            <!-- Formulaire de modification d'un donjon -->
            <form v-if="isLoaded" @submit.prevent="submitDungeonUpdate" class="form-update-dungeon">

                <div class="form-update-dungeon-container">

                    <!-- Données du donjon -->
                    <div class="update-dungeon-container">

                        <div class="nom">

                            <label class="required" for="dungeon_name">Nom du donjon : </label>
                            
                            <input
                                v-model="form.name"
                                class="input-form"
                                type="text"
                                @input="clearMessages"
                                id="dungeon_name"
                                name="dungeon_name"
                                maxlength="100"
                                placeholder="Ex. : La caverne des glaces"
                                required
                            >

                        </div>

                        <div class="niveau-requis">

                            <label class="required" for="dungeon_required_level">Niveau requis du donjon : </label>
                            
                            <input
                                v-model.number="form.requiredLevel"
                                class="input-form"
                                type="number"
                                @input="clearMessages"
                                id="dungeon_required_level"
                                name="dungeon_required_level"
                                min="1"
                                max="4294967295"
                                step="1"
                                placeholder="Ex. : 25"
                                required
                            >

                        </div>

                        <div class="gold-range">

                            <label class="required" for="dungeon_gold_min">Or minimum gagné : </label>
                            
                            <input
                                v-model.number="form.goldMin"
                                class="input-form"
                                type="number"
                                @input="clearMessages"
                                id="dungeon_gold_min"
                                name="dungeon_gold_min"
                                min="0"
                                max="4294967295"
                                step="1"
                                required
                            >

                        </div>

                        <div class="gold-range">

                            <label class="required" for="dungeon_gold_max">Or maximum gagné : </label>
                            
                            <input
                                v-model.number="form.goldMax"
                                class="input-form"
                                type="number"
                                @input="clearMessages"
                                id="dungeon_gold_max"
                                name="dungeon_gold_max"
                                min="0"
                                max="4294967295"
                                step="1"
                                required
                            >

                        </div>

                        <div class="description">

                            <label class="required" for="dungeon_description">Description du donjon : </label>

                            <textarea
                                v-model="form.description"
                                class="input-form"
                                @input="clearMessages"
                                id="dungeon_description"
                                name="dungeon_description"
                                rows="4"
                                maxlength="2000"
                                placeholder="Ex. : Un étrange donjon de glace avec une température très glaciale..."
                                required
                            >
                            </textarea>

                        </div>

                        <div class="image">
                            
                            <label class="required image-label" for="dungeon_image">Image du donjon : </label>

                            <input
                                class="input-form"
                                type="file"
                                ref="imageInput"
                                id="dungeon_image"
                                name="image"
                                accept="image/jpeg,image/png,image/webp"
                                @change="setImageFile"
                            >
                            
                            <img
                                v-if="form.imageUrl"
                                class="dungeon-image"
                                :src="form.imageUrl"
                                alt="Image actuelle du donjon"
                                width="150"
                                height="150"
                            >

                            <small class="image-text-small">Choisis une nouvelle image pour remplacer l’actuelle. JPEG, PNG ou WebP, 5 Mo maximum.</small>
                        
                        </div>

                        <div v-if="imagePreviewUrl" class="image-preview">

                            <label class="image-preview-label">Aperçu de la nouvelle image sélectionnée : </label>

                            <img
                                class="dungeon-image-preview"
                                :src="imagePreviewUrl"
                                alt="Aperçu de la nouvelle image sélectionnée"
                                width="150"
                                height="150"
                            >

                        </div>

                        <div class="is-active">

                            <label class="required" for="dungeon_is_active">Accessibilité :</label>

                            <select 
                                v-model="form.isActive"
                                class="input-select"
                                @change="clearMessages"
                                id="dungeon_is_active"
                                name="dungeon_is_active"
                                required
                            >

                                <option :value="true">Activer le donjon maintenant</option>

                                <option :value="false">Désactiver le donjon pour l’instant</option>

                            </select>
                            
                            <small class="small-text">Un donjon doit contenir au moins un monstre pour pouvoir être activé.</small>

                        </div>

                    </div>

                    <p v-if="error" class="error-dungeon-message" role="alert">{{ error }}</p>

                    <!-- Soumission -->
                    <div class="button-soumission">

                        <p class="submit-text">Vérifiez les informations avant de modifier ce donjon.</p>

                        <button type="submit" class="submit-update-dungeon-button" :disabled="isSubmitting">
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

    .form-update-dungeon {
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

    .form-update-dungeon-container {
        width: 100%;
        padding: 15px;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-evenly;
        gap: 5px;
    }

    .update-dungeon-container {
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

    .submit-update-dungeon-button {
        background: linear-gradient(90deg, rgb(12 51 200), rgb(67 173 9));
        margin-top: 15px;
    }

    .submit-update-dungeon-button:hover {
        background: linear-gradient(90deg, rgb(67 173 9), rgb(12 51 200));
        transform: scale(1.05);
    }

    .submit-text {
        color: aliceblue;
        font-size: medium;
    }

    .error-dungeon-message {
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

    .submit-update-dungeon-button:disabled {
        cursor: wait;
        opacity: 0.7;
    }

    .image {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 8px;
        align-items: center;
    }

    .dungeon-image {
        max-width: 150px;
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

    .image input#dungeon_image {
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

    .dungeon-image-preview {
        max-width: 150px;
        object-fit: contain;
    }

    .small-text {
        color: aliceblue;
    }

    @media (max-width: 640px) {

        .update-dungeon-container {
            width: 100%;
        }

        .image {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
        }

        .image input#dungeon_image {
            width: 100%;
        }

    }

</style>
