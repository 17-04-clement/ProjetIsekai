<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { computed, reactive, ref, watch } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute, useRouter } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useAllLoots } from '@/composables/loots/useAllLoots.js';
    import { useAdminMonsterLoots } from '@/composables/monsters/useAdminMonsterLoots.js';
    import { useCreateMonsterLoots } from '@/composables/monsters/useCreateMonsterLoots.js';
    import { useAdminMonsterDetails } from '@/composables/monsters/useAdminMonsterDetails.js';

    // Définition du/des événement(s) émis par le composant
    const emit = defineEmits(['retry']);

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const route = useRoute();
    const router = useRouter();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const { loots, loading: lootsLoading, error: lootsLoadError } = useAllLoots();
    const { loots: associatedLoots, loading: associationsLoading, error: associationsError, loadLoots: loadAssociatedLoots } = useAdminMonsterLoots();
    const { error, isSubmitting, addLoots } = useCreateMonsterLoots();
    const { monster, loading: monsterLoading, error: monsterError, loadMonster } = useAdminMonsterDetails();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const selectedLootIds = ref([]);
    const lootSettings = reactive({});

    // Déclaration de la/des propriété(s) calculée(s)
    const availableLoots = computed(() => {
        const associatedIds = new Set(associatedLoots.value.map((loot) => Number(loot.id)));
        return loots.value.filter((loot) => !associatedIds.has(Number(loot.id)));
    });

    const loadErrorMessage = computed(() => {
        const loadError = lootsLoadError.value || associationsError.value;
        return loadError?.response?.data?.message
            || loadError?.message
            || 'Une erreur est survenue lors du chargement des butins.';
    });

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function handleLootSelection(lootId, selected) {
        const key = String(lootId);
        error.value = '';

        if (selected) {
            if (!selectedLootIds.value.includes(key)) {
                selectedLootIds.value = [...selectedLootIds.value, key];
            }

            if (!lootSettings[key]) {
                lootSettings[key] = {
                    drop_chance: 100,
                    quantity_min: 1,
                    quantity_max: 1
                };
            }
            return;
        }

        selectedLootIds.value = selectedLootIds.value.filter((id) => id !== key);
        delete lootSettings[key];
    }

    async function submitAssociations() {
        const added = await addLoots(
            route.params.id,
            selectedLootIds.value.map((lootId) => ({
                loot_id: lootId,
                ...lootSettings[lootId]
            }))
        );

        if (added) {
            await router.push({
                name: 'admin-manage-monster-loots',
                params: { id: route.params.id },
                query: route.query
            });
        }
    }

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(
        () => route.params.id,
        (monsterId) => {
            loadMonster(monsterId),
            loadAssociatedLoots(monsterId)
        },
        { immediate: true }
    );

</script>

<template>

    <p v-if="monsterLoading" class="page-message" role="status">Chargement du monstre…</p>

    <section v-else-if="monsterError" class="page-message page-error" role="alert">

        <p>Impossible de charger le monstre.</p>

        <p>{{ monsterError }}</p>

        <button type="button" @click="emit('retry')">Réessayer</button>

    </section>

    <!-- Contenu principal de la page d'ajout de butins à un monstre -->
    <main v-else-if="monster" class="add-monster-loot-page">

        <section class="association-form-section">

            <p v-if="lootsLoading || associationsLoading" class="form-message" role="status">Chargement des butins…</p>

            <p v-else-if="lootsLoadError || associationsError" class="form-error" role="alert">{{ loadErrorMessage }}</p>

            <p v-else-if="availableLoots.length === 0" class="form-message">Tous les butins disponibles sont déjà associés à ce monstre, ou aucun butin n’a encore été créé.</p>

            <form v-else class="association-form" @submit.prevent="submitAssociations">

                <fieldset class="loot-selection">

                    <legend>Sélectionnez un ou plusieurs butins :</legend>

                    <div class="loot-grid scroll-loot">

                        <article v-for="loot in availableLoots"
                            :key="loot.id"
                            class="loot-card"
                            :class="{ 'loot-card-selected': selectedLootIds.includes(String(loot.id)) }"
                        >

                            <label class="loot-choice">

                                <input
                                    type="checkbox"
                                    :checked="selectedLootIds.includes(String(loot.id))"
                                    @change="handleLootSelection(loot.id, $event.target.checked)"
                                >

                                <span class="loot-name">{{ loot.name }}</span>

                            </label>

                            <img
                                v-if="loot.image_url"
                                :src="loot.image_url"
                                :alt="`Image de ${loot.name}`"
                                loading="lazy"
                                width="300"
                                height="100"
                            >

                            <span v-else class="loot-placeholder" aria-hidden="true">🎁</span>

                            <span class="loot-slug">{{ loot.slug }}</span>

                            <div v-if="selectedLootIds.includes(String(loot.id))" class="loot-settings">

                                <label :for="`drop-chance-${loot.id}`">Chance de drop (%)</label>

                                <input
                                    :id="`drop-chance-${loot.id}`"
                                    v-model.number="lootSettings[String(loot.id)].drop_chance"
                                    type="number"
                                    min="0"
                                    max="100"
                                    step="0.01"
                                    required
                                >

                                <label :for="`quantity-min-${loot.id}`">Quantité minimale</label>

                                <input
                                    :id="`quantity-min-${loot.id}`"
                                    v-model.number="lootSettings[String(loot.id)].quantity_min"
                                    type="number"
                                    min="1"
                                    max="4294967295"
                                    step="1"
                                    required
                                >

                                <label :for="`quantity-max-${loot.id}`">Quantité maximale</label>

                                <input
                                    :id="`quantity-max-${loot.id}`"
                                    v-model.number="lootSettings[String(loot.id)].quantity_max"
                                    type="number"
                                    min="1"
                                    max="4294967295"
                                    step="1"
                                    required
                                >

                            </div>

                        </article>

                    </div>

                </fieldset>

                <p class="selection-count" aria-live="polite">
                    {{ selectedLootIds.length }} butin{{ selectedLootIds.length > 1 ? 's' : '' }} sélectionné{{ selectedLootIds.length > 1 ? 's' : '' }}
                </p>

                <p class="form-hint">Associez au moins un butin pour pouvoir ensuite rendre ce monstre disponible.</p>

                <p v-if="error" class="form-error" role="alert">{{ error }}</p>

                <button
                    type="submit"
                    class="submit-association-button"
                    :disabled="isSubmitting || selectedLootIds.length === 0"
                >
                    {{ isSubmitting ? 'Ajout en cours…' : 'Ajouter les butins au monstre' }}
                </button>
                
            </form>

        </section>

    </main>

</template>

<style scoped>

    .page-message {
        max-width: 760px;
        margin: 24px auto;
        color: aliceblue;
        text-align: center;
    }

    .page-error {
        color: #ffb3b3;
    }

    .page-error button {
        padding: 8px 12px;
        border: 0;
        border-radius: 6px;
        cursor: pointer;
    }

    .add-monster-loot-page {
        width: min(100%, 900px);
        margin: 5px auto;
    }

    .association-form-section {
        width: 100%;
        padding: 20px;
        border: 2px solid #8b5a2b;
        border-radius: 12px;
        background: rgb(70 39 20 / 92%);
        color: white;
    }

    .association-form {
        display: grid;
        gap: 14px;
    }

    .loot-selection {
        min-width: 0;
        margin: 0;
        padding: 0;
        border: 0;
    }

    .loot-selection legend {
        margin-bottom: 14px;
        font-weight: 700;
    }

    .scroll-loot {
        overflow-x: auto; 
        white-space: nowrap;
    }

    .scroll-loot::-webkit-scrollbar {
        width: 6px; /* Largeur pour la scrollbar verticale */
        height: 6%; /* Hauteur pour la scrollbar horizontale */
    }

    .scroll-loot::-webkit-scrollbar-track {
        border-radius: 10px;
        background-color: rgba(0, 0, 0, 0);
    }

    .loot-grid.scroll-loot::-webkit-scrollbar-thumb {
        border-radius: 10px;
        background-color: #888;
    }

    .loot-grid {
        max-height: 500px;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
        gap: 10px;
        overflow-y: auto;
        padding: 15px;
    }

    .loot-card {
        display: flex;
        padding: 14px;
        flex-direction: column;
        gap: 8px;
        border: 1px solid rgb(255 255 255 / 28%);
        border-radius: 14px;
        background: rgb(0 0 0 / 55%);
        transition: border-color 0.2s ease, background 0.2s ease;
    }

    .loot-card-selected {
        border-color: #ffe5a3;
        background: rgb(255 229 163 / 12%);
        box-shadow: 0 0 12px rgb(255 229 163 / 25%);
    }

    .loot-choice {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
    }

    .loot-choice input {
        width: 18px;
        height: 18px;
        accent-color: #ffe5a3;
    }

    .loot-name {
        color: #ffe5a3;
        font-weight: 700;
    }

    .loot-card img, .loot-placeholder {
        display: grid;
        width: 100%;
        height: 80px;
        place-items: center;
        border-radius: 10px;
        background: rgb(255 255 255 / 8%);
        object-fit: contain;
    }

    .loot-placeholder {
        font-size: 2rem;
    }

    .loot-slug {
        color: #d7e5f5;
        font-size: 0.85rem;
        overflow-wrap: anywhere;
    }

    .loot-settings {
        display: grid;
        grid-template-columns: 1fr 100px;
        align-items: center;
        gap: 8px;
        font-size: 0.9rem;
    }

    .loot-settings input {
        width: 100%;
        box-sizing: border-box;
        padding: 6px;
    }

    .form-message, .form-hint, .selection-count {
        margin: 0;
    }

    .selection-count {
        font-weight: 700;
    }

    .form-error {
        margin: 0;
        color: #ffb3b3;
        font-weight: 700;
    }

    .submit-association-button {
        justify-self: center;
        padding: 10px 16px;
        border: 0;
        border-radius: 8px;
        background: linear-gradient(90deg, rgb(12 51 200), rgb(67 173 9));
        color: white;
        font: inherit;
        cursor: pointer;
    }

    .submit-association-button:disabled {
        cursor: not-allowed;
        opacity: 0.65;
    }

</style>
