<script setup>

    import { watch } from 'vue';
    import { useUpdateDungeon } from '@/composables/useUpdateDungeon.js';
    import { useRoute } from 'vue-router'

    const route = useRoute()

    const {
        form,
        error,
        success,
        isLoading,
        isLoaded,
        isSubmitting,
        loadDungeon,
        updateDungeon,
        clearMessages
    } = useUpdateDungeon();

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

            <!-- Formulaire de modification d'un donjon -->
            <form v-if="isLoaded" @submit.prevent="updateDungeon(route.params.id)" class="form-update-dungeon">

                <div class="form-update-dungeon-container">

                    <!-- Données du donjon -->
                    <div class="update-dungeon-container">

                        <div class="nom">
                            <!-- Nom -->
                            <label class="required" for="dungeon_name">Nom du donjon : </label>
                            <input v-model="form.name" class="input-form" type="text" @input="clearMessages" id="dungeon_name" name="dungeon_name" maxlength="100" placeholder="Ex. : La caverne des glaces" required>
                        </div>

                        <div class="niveau-requis">
                            <!-- Niveau requis -->
                            <label class="required" for="dungeon_required_level">Niveau requis du donjon : </label>
                            <input v-model.number="form.requiredLevel" class="input-form" type="number" @input="clearMessages" id="dungeon_required_level" name="dungeon_required_level" min="1" max="4294967295" step="1" placeholder="Ex. : 25" required>
                        </div>

                        <div class="description">
                            <!-- Description -->
                            <label class="required" for="dungeon_description">Description du donjon : </label>
                            <textarea v-model="form.description" class="input-form" @input="clearMessages" id="dungeon_description" name="dungeon_description" rows="4" maxlength="2000" placeholder="Ex. : Un étrange donjon de glace avec une température très glaciale..." required></textarea>
                        </div>

                        <div class="is-active">
                            <label class="required" for="dungeon_is_active">Accessibilité :</label>
                            <select v-model="form.isActive" class="input-select" @change="clearMessages" id="dungeon_is_active" name="dungeon_is_active" required>
                                <option :value="true">Activer le donjon maintenant</option>
                                <option :value="false">Désactiver le donjon pour l’instant</option>
                            </select>
                        </div>

                    </div>

                    <p v-if="error" class="error-dungeon-message" role="alert">{{ error }}</p>
                    <p v-if="success" class="success-dungeon-message" role="status" aria-live="polite">{{ success }}</p>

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
        height: 70vh;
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
        grid-gap: 15px;
    }

    label {
        color: aliceblue;
        font-weight: bold;
        margin-top: 15px;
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

    .success-dungeon-message {
        margin: 0;
        padding: 10px 12px;
        border-radius: 8px;
        background: rgb(0 0 0 / 59%);
        border: 1px solid #2b8a3e;
        color: #b7f7c1;
        font-size: 0.9rem;
        font-weight: 600;
    }

    .submit-update-dungeon-button:disabled {
        cursor: wait;
        opacity: 0.7;
    }

    @media (max-width: 640px) {

        .update-dungeon-container {
            width: 100%;
        }
        
    }

</style>
