<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref, watch } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useAdminUpdateMonster } from '@/composables/monsters/useAdminUpdateMonster.js';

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
        loadMonster,
        updateMonster,
        clearMessages
    } = useAdminUpdateMonster();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const isSuccessModalVisible = ref(false);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    async function submitMonsterUpdate() {
        isSuccessModalVisible.value = false;
        const updated = await updateMonster(route.params.id);
        isSuccessModalVisible.value = updated;
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(() => route.params.id,
        (monsterId) => loadMonster(monsterId),
        { immediate: true }
    );

</script>

<template>

    <!-- Contenu principal de la page de modification d'un monstre -->
    <main>

        <section class="section-formulaire">

            <p v-if="isLoading" role="status">Chargement d'un monstre…</p>

            <p v-if="error && !isLoaded" class="error-monster-message" role="alert">
                {{ error }}
                <button type="button" @click="loadMonster(route.params.id)">Réessayer</button>
            </p>

            <BaseModal
                :visible="isSuccessModalVisible"
                title="Monstre modifié"
                close-label="Fermer la confirmation"
                @close="isSuccessModalVisible = false"
            >

                <p class="success-modal-message" role="status" aria-live="polite">{{ success }}</p>
                
                <button class="success-modal-button" type="button" @click="isSuccessModalVisible = false">Fermer</button>

            </BaseModal>

            <!-- Formulaire de modification d'un monstre -->
            <form v-if="isLoaded" @submit.prevent="submitMonsterUpdate" class="form-update-monster">

                <div class="form-update-monster-container">

                    <!-- Données du monstre -->
                    <div class="update-monster-container">

                        <div class="slug">

                            <label class="required" for="monster_slug">Slug du monstre : </label>

                            <input
                                v-model="form.slug"
                                class="input-form"
                                type="text"
                                @input="clearMessages"
                                id="monster_slug"
                                name="monster_slug"
                                maxlength="64"
                                pattern="[a-z0-9]+(_[a-z0-9]+)*"
                                title="Utilisez uniquement des minuscules, des chiffres et des tirets bas."
                                placeholder="Ex. : ice_golem"
                                required
                            >

                        </div>

                        <div class="nom">

                            <label class="required" for="monster_name">Nom du monstre : </label>

                            <input
                                v-model="form.name"
                                class="input-form"
                                type="text"
                                @input="clearMessages"
                                id="monster_name"
                                name="monster_name"
                                maxlength="100"
                                placeholder="Ex. : Golem de Glace"
                                required
                            >

                        </div>

                        <div class="description">

                            <label class="required" for="monster_description">Description du monstre : </label>

                            <textarea
                                v-model="form.description"
                                class="input-form"
                                @input="clearMessages"
                                id="monster_description"
                                name="monster_description"
                                rows="4"
                                maxlength="2000"
                                placeholder="Ex. : Un étrange monstre de glace avec une température très glaciale..."
                                required
                            >
                            </textarea>

                        </div>

                        <div class="image">

                            <label class="image-label" for="monster_image">Remplacer l’image du monstre (facultatif) : </label>

                            <input
                                class="input-form"
                                type="file"
                                ref="imageInput"
                                id="monster_image"
                                name="image"
                                accept="image/jpeg,image/png,image/webp"
                                @change="setImageFile"
                            >

                            <img
                                v-if="form.imageUrl"
                                class="monster-image"
                                :src="form.imageUrl"
                                alt="Image actuelle du monstre"
                                width="150"
                                height="150"
                            >

                            <small class="image-text-small">L’image actuelle est conservée si tu n’en sélectionnes pas. JPEG, PNG ou WebP, 5 Mo maximum.</small>

                        </div>

                        <div v-if="imagePreviewUrl" class="image-preview">

                            <label class="image-preview-label">Aperçu de la nouvelle image sélectionnée : </label>
                            
                            <img
                                class="monster-image-preview"
                                :src="imagePreviewUrl"
                                alt="Aperçu de la nouvelle image sélectionnée"
                                width="150"
                                height="150"
                            >

                        </div>

                        <div class="max-health">

                            <label class="required" for="monster_max_health">Santé maximale du monstre : </label>

                            <input
                                v-model.number="form.max_health"
                                class="input-form"
                                type="number"
                                @input="clearMessages"
                                id="monster_max_health"
                                name="monster_max_health"
                                min="1"
                                max="4294967295"
                                step="1"
                                placeholder="Ex. : 1000"
                                required
                            >

                        </div>

                        <div class="attack">

                            <label class="required" for="monster_attack">Attaque du monstre : </label>
                            
                            <input
                                v-model.number="form.attack"
                                class="input-form"
                                type="number"
                                @input="clearMessages"
                                id="monster_attack"
                                name="monster_attack"
                                min="0"
                                max="4294967295"
                                step="1"
                                placeholder="Ex. : 100"
                                required
                            >

                        </div>

                        <div class="defense">

                            <label class="required" for="monster_defense">Défense du monstre : </label>
                            
                            <input
                                v-model.number="form.defense"
                                class="input-form"
                                type="number"
                                @input="clearMessages"
                                id="monster_defense"
                                name="monster_defense"
                                min="0"
                                max="4294967295"
                                step="1"
                                placeholder="Ex. : 50"
                                required
                            >

                        </div>

                        <div class="experience_reward">

                            <label class="required" for="monster_experience_reward">Récompense d'expérience du monstre : </label>

                            <input
                                v-model.number="form.experience_reward"
                                class="input-form"
                                type="number"
                                @input="clearMessages"
                                id="monster_experience_reward"
                                name="monster_experience_reward"
                                min="0"
                                max="4294967295"
                                step="1"
                                placeholder="Ex. : 200"
                                required
                            >

                        </div>

                        <div class="is-available">

                            <label class="required" for="monster_is_available">Disponibilité :</label>

                            <select
                                v-model="form.isAvailable"
                                class="input-select"
                                @change="clearMessages"
                                id="monster_is_available"
                                name="monster_is_available"
                                required
                            >

                                <option :value="true">Rendre disponible dans le jeu</option>

                                <option :value="false">Laisser indisponible</option>

                            </select>

                            <small class="small-text">Un monstre doit avoir au moins un butin associé pour être disponible.</small>

                        </div>

                    </div>

                    <p v-if="error" class="error-monster-message" role="alert">{{ error }}</p>

                    <div class="button-soumission">

                        <p class="submit-text">Vérifiez les informations avant de modifier ce monstre.</p>

                        <button type="submit" class="submit-update-monster-button" :disabled="isSubmitting">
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

    .form-update-monster {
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

    .form-update-monster-container {
        width: 100%;
        padding: 15px;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-evenly;
        gap: 5px;
    }

    .update-monster-container {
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

    .submit-update-monster-button {
        background: linear-gradient(90deg, rgb(12 51 200), rgb(67 173 9));
        margin-top: 15px;
    }

    .submit-update-monster-button:hover {
        background: linear-gradient(90deg, rgb(67 173 9), rgb(12 51 200));
        transform: scale(1.05);
    }

    .submit-text {
        color: aliceblue;
        font-size: medium;
    }

    .error-monster-message {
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

    .submit-update-monster-button:disabled {
        cursor: wait;
        opacity: 0.7;
    }

    .image {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 8px;
        align-items: center;
    }

    .monster-image {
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

    .image input#monster_image {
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

    .monster-image-preview {
        max-width: 150px;
        object-fit: contain;
    }

    .small-text {
        color: aliceblue;
    }

    @media (max-width: 640px) {

        .update-monster-container {
            width: 100%;
        }

        .image {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
        }

        .image input#monster_image {
            width: 100%;
        }

    }

</style>
