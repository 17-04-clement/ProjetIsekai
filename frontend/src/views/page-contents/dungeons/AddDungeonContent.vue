<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRouter } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useAdminCreateDungeon } from '@/composables/dungeons/useAdminCreateDungeon.js';

    // Importation du/des composant(s) utilisé(s) dans le composant.
    import BaseModal from '@/components/BaseModal.vue';

    // Initialisation de la route actuelle.
    const router = useRouter();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        form,
        error,
        success,
        isSubmitting,
        imagePreviewUrl,
        setImageFile,
        createDungeon,
        clearMessages
    } = useAdminCreateDungeon();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const isSuccessModalVisible = ref(false);
    const createdDungeonId = ref('');

    async function submitDungeon() {
        isSuccessModalVisible.value = false;
        createdDungeonId.value = form.id.trim();
        const created = await createDungeon();
        isSuccessModalVisible.value = created;
    }

    function goToDungeonMonsters() {
        router.push({
            name: 'admin-manage-dungeon-monsters',
            params: { id: createdDungeonId.value }
        });
    }

</script>

<template>

    <!-- Contenu principal de la page d'ajout de donjon -->
    <main>

        <section class="section-formulaire">

            <BaseModal
                :visible="isSuccessModalVisible"
                title="Donjon ajouté"
                close-label="Fermer la confirmation"
                @close="isSuccessModalVisible = false"
            >
                <p class="success-modal-message" role="status" aria-live="polite">{{ success }}</p>

                <button class="success-modal-button" type="button" @click="goToDungeonMonsters">Cliquer ici pour ajouter des monstres au donjon</button>
                
            </BaseModal>

            <!-- Formulaire d'ajout d'un donjon -->
            <form @submit.prevent="submitDungeon" class="form-add-dungeon">

                <div class="form-add-dungeon-container">

                    <div class="add-dungeon-container">

                        <div class="id">

                            <label class="required" for="dungeon_id">ID du donjon : </label>
                            
                            <input
                                v-model="form.id"
                                class="input-form"
                                type="text"
                                @input="clearMessages"
                                id="dungeon_id"
                                name="dungeon_id"
                                maxlength="64"
                                pattern="[a-z0-9]+(_[a-z0-9]+)*"
                                title="Utilisez uniquement des minuscules, des chiffres et des tirets bas."
                                placeholder="Ex. : ice_cavern"
                                required
                            >
                        
                        </div>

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
                                required>
                            </textarea>
                        
                        </div>

                        <div class="image">

                            <label class="required" for="dungeon_image">Image du donjon :</label>

                            <input
                                class="input-form"
                                type="file"
                                ref="imageInput"
                                id="dungeon_image"
                                name="image"
                                accept="image/jpeg,image/png,image/webp"
                                @change="setImageFile"
                                required
                            >

                            <img
                                v-if="imagePreviewUrl"
                                class="dungeon-image-preview"
                                :src="imagePreviewUrl"
                                alt="Aperçu de l’image sélectionnée pour le donjon"
                                width="150"
                                height="150"
                            >

                            <small>Formats acceptés : JPEG, PNG ou WebP. Taille maximale : 5 Mo.</small>

                        </div>

                    </div>
                    <p v-if="error" class="error-dungeon-message" role="alert">{{ error }}</p>

                    <div class="button-soumission">

                        <p class="submit-text">
                            Le donjon sera créé désactivé. Vous pourrez lui associer des monstres avant de l’activer.
                        </p>

                        <button type="submit" class="submit-add-dungeon-button" :disabled="isSubmitting">
                            {{ isSubmitting ? 'Création en cours…' : 'Ajouter le donjon !' }}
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

    .form-add-dungeon {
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

    .form-add-dungeon-container {
        width: 100%;
        padding: 15px;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-evenly;
        gap: 5px;
    }

    .add-dungeon-container {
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

    .submit-add-dungeon-button {
        background: linear-gradient(90deg, rgb(12 51 200), rgb(67 173 9));
        margin-top: 15px;
    }

    .submit-add-dungeon-button:hover {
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
        padding: 10px 16px;
        border: 0;
        border-radius: 8px;
        background: linear-gradient(90deg, #3498db, #8e44ad);
        color: white;
        font: inherit;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
    }

    .success-modal-button:hover {
        background: linear-gradient(90deg, #8e44ad, #3498db);
        box-shadow: 0 0 15px rgb(255 255 255 / 40%);
        transform: scale(1.05);
    }

    .success-modal-button:focus-visible {
        outline: 3px solid #ffd484;
        outline-offset: 3px;
    }

    .submit-add-dungeon-button:disabled {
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

    .image img.dungeon-image-preview {
        grid-row: 2;
        grid-column: 1;
        max-width: 150px;
        object-fit: contain;
    }

    .image input#dungeon_image {
        grid-row: 2;
        grid-column: 2;
    }

    .image small {
        color: aliceblue;
        grid-row: 3;
        grid-column: 1 / -1;
    }

    @media (max-width: 640px) {

        .add-dungeon-container {
            width: 100%;
        }

        .image {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .image img.dungeon-image-preview {
            max-width: 150px;
        }

        .image input#dungeon_image {
            width: 100%;
        }

    }

</style>
