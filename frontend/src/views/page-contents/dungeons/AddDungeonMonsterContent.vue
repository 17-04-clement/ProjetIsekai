<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { watch, computed, ref } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute, useRouter } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useAllAdminMonsters } from '@/composables/monsters/useAdminAllMonsters.js';
    import { useAdminDungeonMonsters } from '@/composables/dungeons/useAdminDungeonMonsters.js';
    import { useAdminDungeonDetails } from '@/composables/dungeons/useAdminDungeonDetails.js';

    // Définition du/des événement(s) émis par le composant
    const emit = defineEmits(['retry']);

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const route = useRoute();
    const router = useRouter();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        monsters,
        loading: monstersLoading,
        error: monstersLoadError
    } = useAllAdminMonsters();

    const {
        isSubmitting,
        actionError,
        clearActionMessages,
        addMonsters
    } = useAdminDungeonMonsters();

    const {
        dungeon,
        loading: dungeonLoading,
        error: dungeonError,
        loadDungeon
    } = useAdminDungeonDetails();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const selectedMonsterIds = ref([]);

    // Déclaration de la/des propriété(s) calculée(s)
    const monstersLoadErrorMessage = computed(() => monstersLoadError.value?.response?.data?.message || monstersLoadError.value?.message || 'Une erreur est survenue lors du chargement des monstres.');
    const availableMonsters = computed(() => monsters.value.filter((monster) => monster.is_available));

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    async function submitAssociation() {
        
        const added = await addMonsters(route.params.id, selectedMonsterIds.value);

        if (added) {
            await router.push({
                name: 'admin-manage-dungeon-monsters',
                params: { id: route.params.id },
                query: route.query
            });
        }
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(
        () => route.params.id,
        (dungeonId) => loadDungeon(dungeonId),
        { immediate: true }
    );

</script>

<template>

    <p v-if="dungeonLoading" class="page-message" role="status">Chargement du donjon…</p>

    <section v-else-if="dungeonError" class="page-message page-error" role="alert">

        <p>Impossible de charger le donjon.</p>

        <p>{{ dungeonError }}</p>

        <button type="button" @click="emit('retry')">Réessayer</button>

    </section>

    <!-- Contenu principal de la page d'ajout de monstres dans un donjon -->
    <main v-else-if="dungeon" class="add-dungeon-monster-page">

        <section class="association-form-section">

            <p v-if="monstersLoading" class="form-message" role="status">Chargement des monstres…</p>

            <p v-else-if="monstersLoadError" class="form-error" role="alert">{{ monstersLoadErrorMessage }}</p>

            <p v-else-if="availableMonsters.length === 0" class="form-message">
                Aucun monstre n’est disponible pour ce donjon. Associez au moins un butin à un monstre et rendez-le disponible avant de continuer.
                <router-link :to="{ name: 'admin-monsters' }">Gérer les monstres</router-link>
            </p>

            <form v-else class="association-form" @submit.prevent="submitAssociation">

                <fieldset class="monster-selection">

                    <legend>Sélectionnez un ou plusieurs monstres :</legend>

                    <div class="monster-grid">

                        <label
                            v-for="monster in availableMonsters"
                            :key="monster.id"
                            class="monster-card"
                            :class="{ 'monster-card-selected': selectedMonsterIds.includes(String(monster.id)) }"
                        >
                            <input
                                v-model="selectedMonsterIds"
                                type="checkbox"
                                :value="String(monster.id)"
                                @change="clearActionMessages"
                            >

                            <img
                                v-if="monster.image_url"
                                :src="monster.image_url"
                                :alt="`Image de ${monster.name}`"
                                loading="lazy"
                                width="300"
                                height="100"
                            >

                            <span v-else class="monster-placeholder" aria-hidden="true">❔</span>

                            <span class="monster-name">{{ monster.name }}</span>

                            <span class="monster-slug">{{ monster.slug }}</span>

                            <span class="monster-prompt">{{ selectedMonsterIds.includes(String(monster.id)) ? 'Sélectionné' : 'Cliquer pour sélectionner' }}</span>

                        </label>

                    </div>

                </fieldset>

                <p class="position-hint">Les monstres sélectionnés seront ajoutés à la fin de la liste, dans l’ordre choisi.</p>

                <p class="selection-count" aria-live="polite">
                    {{ selectedMonsterIds.length }} monstre{{ selectedMonsterIds.length > 1 ? 's' : '' }} sélectionné{{ selectedMonsterIds.length > 1 ? 's' : '' }}
                </p>

                <p v-if="actionError" class="form-error" role="alert">{{ actionError }}</p>

                <button
                    type="submit"
                    class="submit-association-button"
                    :disabled="isSubmitting || selectedMonsterIds.length === 0"
                >
                    {{ isSubmitting ? 'Ajout en cours…' : 'Ajouter les monstres au donjon' }}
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

    .add-dungeon-monster-page {
        width: min(100%, 900px);
        margin: 24px auto;
    }

    .back-to-dungeon-monsters {
        display: inline-block;
        margin-bottom: 16px;
        color: aliceblue;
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
        gap: 12px;
    }

    .monster-selection {
        min-width: 0;
        margin: 0;
        padding: 0;
        border: 0;
    }

    .monster-selection legend {
        margin-bottom: 14px;
        font-weight: 700;
    }

    .monster-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 12px;
    }

    .monster-card {
        display: flex;
        min-height: 210px;
        padding: 14px;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border: 1px solid rgb(255 255 255 / 28%);
        border-radius: 14px;
        background: rgb(0 0 0 / 55%);
        text-align: center;
        cursor: pointer;
        transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
    }

    .monster-card:hover, .monster-card:focus-within {
        transform: translateY(-3px);
        border-color: #ffe5a3;
    }

    .monster-card-selected {
        border-color: #ffe5a3;
        background: rgb(255 229 163 / 14%);
        box-shadow: 0 0 12px rgb(255 229 163 / 28%);
    }

    .monster-card input {
        align-self: flex-end;
        width: 18px;
        height: 18px;
        accent-color: #ffe5a3;
    }

    .monster-card img, .monster-placeholder {
        display: grid;
        width: 100%;
        height: 100px;
        place-items: center;
        border-radius: 10px;
        background: rgb(255 255 255 / 8%);
        object-fit: contain;
    }

    .monster-placeholder {
        font-size: 2rem;
    }

    .monster-name {
        color: #ffe5a3;
        font-weight: 700;
    }

    .monster-slug, .monster-prompt {
        color: #d7e5f5;
        font-size: 0.85rem;
        overflow-wrap: anywhere;
    }

    .selection-count {
        margin: 0;
        font-weight: 700;
    }

    .position-hint, .form-message {
        margin: 4px 0;
    }

    .form-error {
        color: #ffb3b3;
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
