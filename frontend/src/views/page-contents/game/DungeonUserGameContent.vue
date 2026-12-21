<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref, computed, watch } from 'vue';

    // Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
    import { useRoute, useRouter } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useUserIsekaiGame } from '@/composables/game/useUserIsekaiGame';
    import { useUserCurrent } from '@/composables/profile/useUserCurrent';
    import { useUserGameProgress } from '@/composables/profile/useUserGameProgress';
    import { useUserDungeonDetails } from '@/composables/dungeons/useUserDungeonDetails.js';
    import { useUserDungeonMonsters } from '@/composables/dungeons/useUserDungeonMonsters.js';

    // Importation du/des composant(s) utilisé(s) dans le composant.
    import BaseModal from '@/components/BaseModal.vue';
    import FinalDungeonModale from '@/components/game/FinalDungeonModale.vue';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const route = useRoute();
    const router = useRouter();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        startDungeonCombat,
        performDungeonCombatAction
    } = useUserIsekaiGame({ autoLoad: false });

    const {
        user,
        loading: userLoading,
        error: userError,
        loadUser
    } = useUserCurrent({ autoLoad: false });

    const {
        gameProgress,
        loading: profileGameProgressLoading,
        error: profileGameProgressError,
        loadGameProgress
    } = useUserGameProgress({ autoLoad: false });

    const {
        dungeon,
        loading,
        error,
        loadDungeon
    } = useUserDungeonDetails();

    const {
        monsters,
        loading: monstersLoading,
        error: monstersError,
        loadMonsters
    } = useUserDungeonMonsters();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const failedImageUrl = ref('');
    const combatLoading = ref(true);
    const combatReady = ref(false);
    const combatError = ref('');
    const showCombatStartErrorModal = ref(false);
    const combatBeatDelayMs = 700; // Délai en millisecondes entre chaque événement du combat.
    const finalModalDelayMs = 1500; // Délai avant l'affichage du résultat final.
    const currentMonsterIndex = ref(0); // Index du monstre actuellement combattu.
    const currentMonsterFromCombat = ref(null);
    const combatMonsterCount = ref(0);
    const currentHpMonster = ref(0); // Points de vie actuels du monstre.
    const currentDefenseMonster = ref(0);
    const currentHpAdventurer = ref(0); // PV actuels du joueur.
    const currentDefenseAdventurer = ref(0); // Défense temporaire du joueur.
    const potionUsed = ref(false);
    const skillUsed = ref(false);
    const currentExperienceAdventurer = ref(0); // Experience actuels du joueur.
    const currentAction = ref('Un monstre apparaît !'); // Action actuellement affichée.
    const combatHistory = ref([]); // Historique du combat.
    const turn = ref(1); // Numéro du tour actuel.
    const isActionTurn = ref(true);
    const isPlayerActionPending = ref(false);
    const messageTurn = ref(`C'est votre tour ! Que souhaitez-vous faire, aventurier !?`)
    const isGameOver = ref(false);
    const combatResult = ref('');
    const showFinalDungeonModal = ref(false);
    const gold = ref(0);
    const lootsObtain = ref([]);

    // Déclaration de la/des propriété(s) calculée(s)
    const orderedMonsters = computed(() => {
        return [...monsters.value].sort((a, b) => a.position - b.position); // Trier les monstres selon leur position dans le donjon.
    });
    const currentMonster = computed(() => { // Monstre actuellement combattu.
        return currentMonsterFromCombat.value ?? orderedMonsters.value[currentMonsterIndex.value] ?? null;
    });
    const maxHpMonster = computed(() => { // Points de vie maximum du monstre.
        return currentMonster.value?.max_health ?? 0; 
    });
    const healthPercentageMonster = computed(() => { // Pourcentage de santé du monstre.
        if (!maxHpMonster.value) return 0;
        return Math.min(100, Math.max(0, (currentHpMonster.value / maxHpMonster.value) * 100));
    });
    const healthColorMonster = computed(() => { // Couleur de la barre de vie du monstre.
        if (healthPercentageMonster.value > 50) return '#22c55e';
        if (healthPercentageMonster.value > 20) return '#eab308';
        return '#ef4444';
    });
    const maxHpAdventurer = computed(() => { // PV maximum du joueur.
        return gameProgress.value?.max_health ?? 0;
    });
    const isAtMaxHealth = computed(() => {
        return maxHpAdventurer.value > 0 && currentHpAdventurer.value >= maxHpAdventurer.value;
    });
    const healthPercentageUser = computed(() => {
        if (!maxHpAdventurer.value) return 0; // Pourcentage de santé du joueur.
        return Math.min(100, Math.max(0,(currentHpAdventurer.value / maxHpAdventurer.value) * 100));
    });
    const healthColorUser = computed(() => { // Couleur de la barre de vie du joueur.
        if (healthPercentageUser.value > 50) return '#22c55e';
        if (healthPercentageUser.value > 20) return '#eab308';
        return '#ef4444';
    });
    const maxExperienceUserLevel = computed(() => {
        return gameProgress.value?.experiences_next_level ?? 0;
    });
    const experiencePercentUser = computed(() => {
        if (!maxExperienceUserLevel.value) return 0;
        return Math.min(100, Math.max(0,
            (currentExperienceAdventurer.value / maxExperienceUserLevel.value) * 100
        ));
    });
    const isGameLoading = computed(() => { // État du chargement du jeu.
        return loading.value || monstersLoading.value || combatLoading.value;
    });
   
    // Définition des fonction(s) utilisée(s) par le composant.
    function canUserPlay() {
        return (
            !isGameOver.value &&
            isActionTurn.value &&
            !isPlayerActionPending.value &&
            currentMonster.value !== null &&
            currentHpMonster.value > 0 &&
            currentHpAdventurer.value > 0
        );
    };
    
    function handleDungeonImageError() { // Fonction vérifiant l'image du donjon.
        failedImageUrl.value = dungeon.value?.image_url || '';
    };

    function returnToDungeonList() {
        showCombatStartErrorModal.value = false;
        router.push({ name: 'isekai-game' });
    };

    function applyCombatResponse(response) {

        const combat = response.combat;

        combatReady.value = true;
        currentMonsterIndex.value = combat.monster_index;
        currentMonsterFromCombat.value = combat.monster;
        combatMonsterCount.value = combat.monster_count;
        currentHpMonster.value = combat.monster_health;
        currentDefenseMonster.value = combat.monster_defense;
        currentHpAdventurer.value = combat.player_health;
        currentDefenseAdventurer.value = combat.player_defense;
        potionUsed.value = combat.potion_used;
        skillUsed.value = combat.skill_used;
        currentExperienceAdventurer.value = response.progress.experience;
        gameProgress.value = response.progress;
        turn.value = combat.turn;
        combatHistory.value = combat.combat_history;
        lootsObtain.value = combat.loots_obtained;
        gold.value = combat.gold;
        combatResult.value = combat.status === 'active' ? '' : combat.status;
        isGameOver.value = combat.status !== 'active';
        showFinalDungeonModal.value = isGameOver.value;
        isActionTurn.value = !isGameOver.value;

        if (combat.status === 'victory') {
            currentAction.value = 'Félicitations ! Vous avez vaincu tous les monstres du donjon ! Bravo !';
            messageTurn.value = 'Victoire ! Vous avez réussi à combattre les monstres du donjon !';

        } else if (combat.status === 'defeat') {
            currentAction.value = 'Dommage ! Les monstres vous ont vaincu...';
            messageTurn.value = 'Fin du combat ! Vous avez perdu le combat contre les monstres du donjon...';

        } else {
            currentAction.value = combat.combat_history[0]?.message ?? 'Le combat continue.';
            messageTurn.value = "C'est votre tour ! Que souhaitez-vous faire, aventurier !?";
        }
    };

    function historyEntryKey(entry) {
        return `${entry.turn}-${entry.attacker}-${entry.message}`;
    }

    async function performAction(action) {

        if (!canUserPlay()) return;

        isPlayerActionPending.value = true;
        combatError.value = '';
        currentAction.value = action === 'attack'
            ? 'Vous préparez votre attaque…'
            : action === 'defend'
                ? 'Vous vous préparez à vous défendre…'
                : action === 'potion'
                    ? 'Vous préparez votre potion…'
                    : 'Vous préparez votre compétence…';
        messageTurn.value = 'Le tour se déroule…';

        try {

            const response = await performDungeonCombatAction(route.params.id, action, turn.value);

            const newEventCount = Math.max(0, response.combat.combat_history.length - combatHistory.value.length);
            const newEvents = response.combat.combat_history.slice(0, newEventCount).reverse();

            for (const event of newEvents) {

                currentAction.value = event.message;

                messageTurn.value = event.attacker === 'monster' ? 'Le monstre vient de jouer…' : event.attacker === 'system' ? 'Événement du donjon' : 'Votre action…';

                if (event.attacker === 'user' && (action === 'attack' || action === 'skill')) {

                    currentHpMonster.value = response.combat.monster_index === currentMonsterIndex.value ? response.combat.monster_health : 0;
                    // Le monstre a subi une attaque, sa défense tombe à 0
                    currentDefenseMonster.value = 0;

                } else if (event.attacker === 'user' && action === 'defend') {

                    // On affiche immédiatement le gain de défense pendant l'animation
                    currentDefenseAdventurer.value = gameProgress.value?.defense ?? 0;

                } else if (event.attacker === 'user' && action === 'potion') {

                    currentHpAdventurer.value = Math.min(maxHpAdventurer.value, currentHpAdventurer.value + Math.ceil(maxHpAdventurer.value / 2));
                }

                if (event.attacker === 'system' && event.message.includes('protection')) {
                    currentDefenseMonster.value = 0;
                }

                if (event.experience_reward !== undefined) {

                    currentExperienceAdventurer.value = response.progress.experience;

                    gameProgress.value = {
                        ...gameProgress.value,
                        level: response.progress.level,
                        experience: response.progress.experience,
                        experiences_next_level: response.progress.experiences_next_level
                    };
                }

                if (event.attacker === 'monster') {

                    currentHpAdventurer.value = response.combat.player_health;
                    currentDefenseAdventurer.value = response.combat.player_defense;
                    currentDefenseMonster.value = response.combat.monster_defense;

                    if (response.combat.monster_index !== currentMonsterIndex.value) {
                        currentMonsterIndex.value = response.combat.monster_index;
                        currentMonsterFromCombat.value = response.combat.monster;
                        currentHpMonster.value = response.combat.monster_health;
                    }
                }

                combatHistory.value = [event, ...combatHistory.value];

                await new Promise(resolve => window.setTimeout(resolve, combatBeatDelayMs));
            }

            if (response.combat.status === 'victory' || response.combat.status === 'defeat') {
                await new Promise(resolve => window.setTimeout(resolve, finalModalDelayMs));
            }

            applyCombatResponse(response);

        } catch (requestError) {

            combatError.value = requestError.response?.data?.message || 'Impossible d’enregistrer cette action.';

            currentAction.value = combatError.value;

            messageTurn.value = "C'est votre tour ! Que souhaitez-vous faire, aventurier !?";

        } finally {
            isPlayerActionPending.value = false;
        }
    };

    function userAttack() {
        return performAction('attack');
    };

    function userDefense() {
        return performAction('defend');
    };

    function userPotion() {
        return performAction('potion');
    };

    function userSkill() {
        return performAction('skill');
    };

    async function loadDungeonCombat(dungeonId) {

        // Réinitialiser le combat et l'affichage.
        combatLoading.value = true;
        combatReady.value = false;
        combatError.value = '';
        showCombatStartErrorModal.value = false;
        currentMonsterIndex.value = 0;
        currentMonsterFromCombat.value = null;
        combatMonsterCount.value = 0;
        currentHpMonster.value = 0;
        currentDefenseMonster.value = 0;
        failedImageUrl.value = '';
        turn.value = 1;
        combatHistory.value = [];
        currentAction.value = 'Un monstre apparaît !';
        isGameOver.value = false;
        currentHpAdventurer.value = 0;
        currentExperienceAdventurer.value = 0;
        showFinalDungeonModal.value = false;
        gold.value = 0;
        lootsObtain.value = [];
        isActionTurn.value = true;
        isPlayerActionPending.value = false;
        currentDefenseAdventurer.value = 0;
        potionUsed.value = false;
        skillUsed.value = false;

        if (!dungeonId) {
            combatLoading.value = false;
            return;
        }

        try {
            await Promise.all([loadDungeon(dungeonId), loadMonsters(dungeonId), loadUser(), loadGameProgress()]);

            const loadError = error.value || monstersError.value || userError.value || profileGameProgressError.value;

            if (loadError) {

                const message = typeof loadError === 'string'
                    ? loadError
                    : loadError.response?.data?.message || loadError.message;

                throw new Error(message || 'Impossible de charger les données nécessaires au combat.');
            }

            if (!user.value || !gameProgress.value) {
                throw new Error('Les informations du joueur ou sa progression sont indisponibles.');
            }

            const combat = await startDungeonCombat(dungeonId);

            applyCombatResponse(combat);

        } catch (requestError) {

            combatError.value = requestError.response?.data?.message || requestError.message || 'Impossible de charger le combat.';

            showCombatStartErrorModal.value = true;

        } finally {
            combatLoading.value = false;
        }
    };

    function replayDungeon() {
        if (combatLoading.value) return;
        loadDungeonCombat(route.params.id);
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(() => gameProgress.value?.health, (health) => {
        if (health === undefined) return;
        currentHpAdventurer.value = health;
    }, { immediate: true });

    watch(() => gameProgress.value?.experience, (experience) => {
        if (experience === undefined) return;
            currentExperienceAdventurer.value = experience;
        },
        { immediate: true }
    );

    watch(
        () => route.params.id,
        loadDungeonCombat,
        { immediate: true }
    );

</script>

<template>

    <!-- Contenu principal de la page de jeu d'un donjon -->
    <main class="isekai-game">

        <img v-if="dungeon?.image_url && failedImageUrl !== dungeon.image_url"
            class="dungeon-background-image"
            :src="dungeon.image_url"
            alt="Image du donjon"
            aria-hidden="true"
            @error="handleDungeonImageError"
            width="1920"
            height="1080"
        >

        <div v-if="dungeon?.image_url && failedImageUrl !== dungeon.image_url"
            class="dungeon-background-overlay"
            aria-hidden="true"
        ></div>

        <!-- Chargement du donjon et des monstres -->
        <p v-if="isGameLoading" class="details-message" role="status">Chargement du donjon et de ses monstres…</p>

        <!-- Erreur de chargement du donjon -->
        <section v-else-if="error" class="details-message details-error" role="alert">

            <h2>Impossible de charger ce donjon</h2>

            <p>{{ error }}</p>

            <button type="button" class="details-button" @click="loadDungeonCombat(route.params.id)">Réessayer</button>

        </section>

        <section v-else-if="combatError && !combatReady" class="details-message details-error" role="alert">

            <h2>Impossible de commencer ce combat</h2>

            <p>{{ combatError }}</p>

        </section>

        <div v-else-if="dungeon" class="dungeon-game">

            <div class="dungeon-game-container">

                <h2>{{ dungeon.name }}</h2>

                <!-- Aucun monstre dans le donjon -->
                <div v-if="orderedMonsters.length === 0">

                    <p>Aucun monstre dans ce donjon.</p>

                </div>

                <!-- Système de combat -->
                <template v-else>

                    <div class="informations-details-container">

                        <div class="informations-monster-details-container">

                            <div class="monster-title-container">

                                <p class="count-monsters-title" v-if="currentMonster"> Monstre {{ currentMonsterIndex + 1 }}/ {{ combatMonsterCount }}</p>

                                <p class="monster-title">{{ currentMonster?.name ?? 'Il n\'y a plus aucun monstre' }}</p>

                                <p class="enemy-type-title"><span class="enemy-type">Monstre</span></p>

                            </div>

                            <div v-if="currentMonster" class="informations-monster-details">

                                <img
                                    v-if="currentMonster"
                                    :src="currentMonster.image_url"
                                    :alt="currentMonster.name"
                                    class="image_url_monster"
                                    width="120"
                                    height="120"
                                />

                                <div class="informations-monster-stats">

                                    <p>Attaque : {{ currentMonster.attack }}</p>

                                    <p>Défense : {{ currentMonster.defense }}</p>

                                    <p v-if="currentDefenseMonster > 0" style="color: #22c55e;">🛡️ Protection : {{ currentDefenseMonster }} de défense</p>

                                </div>

                            </div>

                            <!-- Barre de vie du monstre -->
                            <div v-if="currentMonster" class="health-bar-container">

                                <div class="health-bar">

                                    <div
                                        class="health-fill"
                                        :style="{
                                            width: healthPercentageMonster + '%',
                                            backgroundColor: healthColorMonster}"
                                    ></div>

                                </div>

                                <p>{{ currentHpMonster }} / {{ maxHpMonster }} PV</p>

                            </div>

                        </div>

                        <div class="informations-user-adventurer-details-container">

                            <p v-if="userLoading || profileGameProgressLoading" class="details-message" role="status">Chargement de l'utilisateur et de sa progression...</p>

                            <section v-else-if="userError || profileGameProgressError" class="details-message details-error" role="alert">

                                <h2>Impossible de charger l'utilisateur et sa progression</h2>

                                <p>{{ userError || profileGameProgressError }}</p>

                                <button type="button" class="details-button" @click="async () => { await loadUser(); await loadGameProgress();}">Réessayer</button>

                            </section>

                            <!-- Informations du joueur -->
                            <template v-else>

                                <div class="user-adventurer-title-container">

                                    <p class="user-level">Votre niveau : {{ gameProgress?.level ?? '—'}}</p>

                                    <p class="user-class-title">Votre classe : {{ user?.class ?? '—' }}</p>

                                    <p class="user-adventurer-title"><span class="user-adventurer">Joueur {{ user?.firstname ?? '' }}</span></p>

                                </div>

                                <div class="informations-user-adventurer-details">

                                    <div class="informations-user-adventurer-stats">

                                        <p>Votre Attaque : {{ gameProgress?.attack ?? '—' }}</p>

                                        <p>Votre Défense : {{ gameProgress?.defense ?? '—'  }}</p>

                                        <p v-if="currentDefenseAdventurer > 0" style="color: #22c55e;">🛡️ Protection : {{ currentDefenseAdventurer }} de défense</p>

                                    </div>

                                </div>

                                <!-- Barre de vie du joueur -->
                                <div class="health-bar-container">

                                    <div class="health-bar">

                                        <div class="health-fill"
                                            :style="{
                                                width: healthPercentageUser + '%',
                                                backgroundColor: healthColorUser
                                            }"
                                        ></div>

                                    </div>

                                    <p>{{ currentHpAdventurer }} / {{ maxHpAdventurer }} PV</p>

                                </div>

                                <!-- Barre d'experience du joueur -->
                                <div class="experience-bar-container">

                                    <p>Exp :</p>

                                    <div class="experience-bar">

                                        <div class="experience-fill"
                                            :style="{
                                                width: experiencePercentUser + '%',
                                                backgroundColor: '#00a3ff'
                                            }"
                                        ></div>

                                    </div>

                                    <p>{{ currentExperienceAdventurer }} / {{ maxExperienceUserLevel }}</p>

                                </div>

                            </template>

                        </div>

                    </div>
                    
                    <div class="game-board-container">

                        <p>Tour {{ turn }}</p>

                        <p>{{ messageTurn }}</p>

                        <div class="user-game-board">

                            <div
                                v-if="gameProgress"
                                class="attack-action-wrapper"
                            >

                                <button
                                    v-if="gameProgress"
                                    class="attack-button action-button"
                                    @click="userAttack"
                                    :disabled="!currentMonster || currentHpAdventurer <= 0 || !isActionTurn || isGameOver || isPlayerActionPending"
                                >

                                    <img src="/images/logo-game-attack.png" alt="Logo Attaque" width="25" height="25">
                                    Attaquer (-{{ gameProgress.attack }} PV sur le monstre)

                                </button>

                            </div>

                            <div
                                v-if="gameProgress"
                                class="defense-action-wrapper"
                                :tabindex="currentDefenseAdventurer > 0 ? 0 : null"
                                :aria-describedby="currentDefenseAdventurer > 0 ? 'defense-disabled-tooltip' : null"
                            >
                                <span
                                    v-if="currentDefenseAdventurer > 0"
                                    id="defense-disabled-tooltip"
                                    class="action-button-tooltip"
                                    role="tooltip"
                                >
                                    Vous bénéficiez déjà d’une protection active jusqu’à la prochaine attaque reçue.
                                </span>

                                <button
                                    class="defense-button action-button"
                                    @click="userDefense"
                                    :disabled="!currentMonster || currentHpAdventurer <= 0 || currentDefenseAdventurer > 0 || !isActionTurn || isGameOver || isPlayerActionPending"
                                >
                                    <img src="/images/logo-game-defense.png" alt="Logo Défense" width="25" height="25">
                                    {{ currentDefenseAdventurer > 0 ? 'Protection déjà active' : `Défendre (-${gameProgress.defense} attaque du monstre)` }}
                                </button>
                            </div>

                            <div
                                v-if="gameProgress"
                                class="attack-skill-action-wrapper"
                                :tabindex="skillUsed ? 0 : null"
                                :aria-describedby="skillUsed ? 'skill-disabled-tooltip' : null"
                            >
                                <span
                                    v-if="skillUsed"
                                    id="skill-disabled-tooltip"
                                    class="action-button-tooltip"
                                    role="tooltip"
                                >
                                    Cette compétence ne peut être utilisée qu’une fois par combat de donjon.
                                </span>

                                <button
                                    class="attack-skill-button action-button"
                                    @click="userSkill"
                                    :disabled="!currentMonster || currentHpAdventurer <= 0 || skillUsed || !isActionTurn || isGameOver || isPlayerActionPending"
                                >
                                    <img src="/images/logo-game-skill.png" alt="Logo Attaque" width="25" height="25">
                                    {{ skillUsed ? 'Compétence déjà utilisée' : 'Attaque compétence (dégâts x2)' }}

                                </button>

                            </div>

                            <div
                                v-if="gameProgress"
                                class="potion-action-wrapper"
                                :tabindex="potionUsed || isAtMaxHealth ? 0 : null"
                                :aria-describedby="potionUsed || isAtMaxHealth ? 'potion-disabled-tooltip' : null"
                            >

                                <span
                                    v-if="potionUsed || isAtMaxHealth"
                                    id="potion-disabled-tooltip"
                                    class="action-button-tooltip"
                                    role="tooltip"
                                >
                                    {{ potionUsed
                                        ? 'Vous ne pouvez utiliser qu’une seule potion par combat de donjon.'
                                        : 'Impossible d’utiliser une potion lorsque vos PV sont au maximum.' }}
                                </span>

                                <button
                                    class="potions-button action-button"
                                    @click="userPotion"
                                    :disabled="!currentMonster || currentHpAdventurer <= 0 || isAtMaxHealth || potionUsed || !isActionTurn || isGameOver || isPlayerActionPending"
                                >
                                    <img src="/images/logo-game-potions.png" alt="Logo Attaque" width="25" height="25">
                                    {{ potionUsed ? 'Potion déjà utilisée' : 'Potion de soin (+50 % des PV max)' }}
                                </button>

                            </div>

                        </div>
                        
                    </div>

                </template>

            </div>

            <div class="current-action-game">
                    
                <h3 class="current-action-title">Action en cours et historique du combat :</h3>

                <p v-if="combatError" class="details-error" role="alert">{{ combatError }}</p>

                <div v-if="combatHistory.length != 0" class="current-turns-container">

                <p class="current-turn" :class="entry.attacker === 'user' ? 'user-turn' : entry.attacker === 'monster' ? 'monster-turn' : 'event-turn'" v-for="entry in combatHistory" :key="historyEntryKey(entry)">
                    {{ entry.attacker === 'system' ? 'Événement' : 'Tour ' + entry.turn }} : <span>{{ entry.message }}</span>
                </p>

                </div>

            </div>

        </div>

    </main>

    <FinalDungeonModale 
        :visible="showFinalDungeonModal"
        :messageFinal="currentAction"
        :combatHistory="combatHistory"
        :gold="gold"
        :lootsObtain="lootsObtain"
        @replay="replayDungeon"
    />

    <BaseModal
        :visible="showCombatStartErrorModal"
        title="Impossible de commencer ce combat"
        close-label="Retourner à la liste des donjons"
        @close="returnToDungeonList"
    >
        <p>{{ combatError }}</p>

        <button
            type="button"
            class="combat-start-error-return-button"
            @click="returnToDungeonList"
        >
            Retour à la liste des donjons
        </button>

    </BaseModal>

</template>

<style scoped>

    .isekai-game {
        position: relative;
        isolation: isolate;
        display: flex;
        min-height: 100vh;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 20px;
        background: #050609;
        color: #fff;
    }

    .dungeon-background-image, .dungeon-background-overlay {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
    }

    .dungeon-background-image {
        z-index: -2;
        object-fit: cover;
    }

    .dungeon-background-overlay {
        z-index: -1;
        background: linear-gradient(135deg, rgb(5 10 8 / 78%), rgb(8 12 10 / 58%));
    }

    .dungeon-game {
        width: 100%;
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: stretch;
        background: #050609;
        border: 1px solid aliceblue;
        border-radius: 10px;
        max-height: 900px;
        font-family: cursive;
        flex: 1;
    }

    .dungeon-game-container {
        width: 100%;
        padding: 5px;
        margin: 5px;
        flex: 3;
        display: flex;
        justify-content: space-evenly;
        align-items: center;
        flex-direction: column;
    }

    .informations-details-container {
        width: 100%;
        padding: 5px;
        margin: 5px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-evenly;
        gap: 25px;
    }

    .informations-monster-details-container {
        width: 100%;
        height: 250px;
        display: flex;
        justify-content: space-evenly;
        align-items: center;
        flex-direction: column;
        border: 1px solid #e03a34;
        border-radius: 10px;
    }

    .informations-monster-details {
        grid-auto-flow: row;
        justify-items: center;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        grid-template-rows: repeat(1, 1fr);
        justify-content: end;
        align-items: center;
    }

    .informations-monster-stats {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
    }

    .monster-title-container {
        width: 100%;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        position: relative;
    }

    .count-monsters-title {
        flex: 1;
        position: absolute;
        top: 10px;
        left: 10px;
    }

    .monster-title {
        display: flex;
        flex: 1;
        justify-content: center;
        text-align: center;
    }

    .enemy-type-title {
        flex: 1;
        position: absolute;
        top: 10px;
        right: 10px;
    }

    .enemy-type {
        padding: 4px;
        border-radius: 8px;
        background-color: darkred;
    }

    .current-action-game {
        width: 100%;
        padding: 5px;
        margin: 5px;
        flex: 1;
        display: flex;
        justify-content: flex-start;
        align-items: center;
        flex-direction: column;
        overflow-y: overlay;
    }

    .current-action-title {
        width: 100%;
        margin-bottom: 10px;
        padding: 5px;
        background-color: #25262c;
        border-radius: 10px;
    }

    .current-evenement {
        width: 50%;
        margin: 10px 5px 10px 5px;
        padding: 5px;
        color: yellow;
        background-color: #25262c;
        border-radius: 10px;
    }

    .current-turns-container {
        width: 100%;
        flex: 1;
        display: flex;
        background-color: #25262c;
        border-radius: 10px;
        flex-direction: column;
        justify-content: flex-start;
        align-items: stretch;
    }

    .current-turn {
        margin: 10px;
        padding: 20px;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        background: black;
        border-radius: 10px;
        font-weight: bold;
        gap: 10px;
    }

    .user-turn {
        color: #00a3ff;
    }

    .monster-turn {
        color: #ef4444;
    }

    .event-turn {
        color: #dfc90a;
    }

    .combat-start-error-return-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        margin: 15px;
        padding: 10px 14px;
        border: 1px solid #17619c;
        border-radius: 10px;
        background: linear-gradient(135deg, #1584b4, #083892);
        box-shadow: 0 8px 24px rgb(0 0 0 / 40%), inset 0 1px rgb(255 255 255 / 15%);
        color: #fff4d6;
        font: inherit;
        font-weight: 700;
        text-shadow: 0 1px 3px rgb(0 0 0 / 70%);
        cursor: pointer;
    }

    .combat-start-error-return-button:hover {
        transform: translateY(-2px);
        border-color: #17619c;
        background: linear-gradient(135deg, #083892, #1584b4);
        box-shadow: 0 11px 28px rgb(0 0 0 / 45%), 0 0 18px rgb(255 212 132 / 18%);
    }

    .informations-user-adventurer-details-container {
        width: 100%;
        height: 250px;
        display: flex;
        justify-content: space-evenly;
        align-items: center;
        flex-direction: column;
        border: 1px solid #00a3ff;
        border-radius: 10px;
    }

    .informations-user-adventurer-details {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .informations-user-adventurer-stats {
        width: 100%;
        margin: 10px;
        display: flex;
        flex-direction: row;
        justify-content: space-evenly;
    }

    .user-adventurer-title-container {
        width: 100%;
        margin: 5px;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        position: relative;
    }

    .user-class-title {
        display: flex;
        flex: 1;
        justify-content: center;
        text-align: center;
    }

    .user-adventurer-title {
        flex: 1;
        position: absolute;
        right: 5px;
    }

    .user-level {
        flex: 1;
        position: absolute;
        left: 5px;
    }

    .user-adventurer {
        padding: 4px;
        border-radius: 8px;
        background-color: rgb(8, 99, 218);
    }

    .game-board-container {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
    }

    .user-game-board {
        width: 80%;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        grid-template-rows: repeat(2, 1fr);
        justify-content: center;
        gap: 10px;
    }

    /* Style commun à TOUS les boutons d'action */
    .action-button {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background-color: rgb(0, 0, 0);
        color: white;
        border: 1px solid aliceblue;
        font-weight: bold;
        gap: 5px;
        cursor: pointer;
    }

    /* État désactivé automatique pour TOUS les boutons */
    .action-button:disabled {
        background-color: #2c2c2c;
        color: #777777;
        border-color: #555555;
        opacity: 0.5;
        cursor: not-allowed;
    }

    .attack-button {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background-color: rgb(0, 0, 0);
        color: white;
        border: 1px solid aliceblue;
        font-weight: bold;
        gap: 5px;
        cursor: pointer;
    }

    /* Styles au survol (uniquement si le bouton est actif) */
    .attack-button:hover:not(:disabled) {
        background-color: rgba(141, 21, 21, 0.250);
        outline: 3px solid rgb(151, 18, 18);
        outline-offset: -1px;
    }

    .attack-action-wrapper {
        width: 100%;
        display: flex;
        position: relative;
        flex-direction: row;
        align-items: center;
        justify-content: center;
    }

    .attack-skill-button {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background-color: rgb(0, 0, 0);
        border: 1px solid aliceblue;
        font-weight: bold;
        gap: 5px;
    }

    .attack-skill-button:hover:not(:disabled) {
        background-color: rgb(201, 175, 28, 0.250);
        outline: 3px solid rgb(201, 175, 28);
        outline-offset: -1px;
    }

    .attack-skill-action-wrapper {
        width: 100%;
        display: flex;
        position: relative;
        flex-direction: row;
        align-items: center;
        justify-content: center;
    }

    .defense-button {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background-color: rgb(0, 0, 0);
        border: 1px solid aliceblue;
        font-weight: bold;
        gap: 5px;
    }

    .defense-button:hover:not(:disabled) {
        background-color: rgb(44, 100, 204, 0.250);
        outline: 3px solid rgb(44, 100, 204);
        outline-offset: -1px;
    }

    .defense-action-wrapper {
        width: 100%;
        display: flex;
        position: relative;
        flex-direction: row;
        align-items: center;
        justify-content: center;
    }

    .potions-button {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background-color: rgb(0, 0, 0);
        border: 1px solid aliceblue;
        font-weight: bold;
        gap: 5px;
    }

    .potion-action-wrapper {
        display: flex;
        position: relative;
        width: 100%;
        flex-direction: row;
        align-items: center;
        justify-content: center;
    }

    .potion-action-wrapper:focus,
    .attack-skill-action-wrapper:focus,
    .defense-action-wrapper:focus {
        outline: none;
    }

    .action-button-tooltip {
        position: absolute;
        z-index: 2;
        bottom: calc(100% - 65px);
        left: 50%;
        width: max-content;
        max-width: min(280px, 85vw);
        padding: 8px 12px;
        transform: translateX(-50%);
        border: 1px solid aliceblue;
        border-radius: 6px;
        background: #1b1b1b;
        color: white;
        font-size: 0.9rem;
        font-weight: normal;
        text-align: center;
        visibility: hidden;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.15s ease;
    }

    .potion-action-wrapper:hover .action-button-tooltip,
    .potion-action-wrapper:focus .action-button-tooltip,
    .attack-skill-action-wrapper:hover .action-button-tooltip,
    .attack-skill-action-wrapper:focus .action-button-tooltip,
    .defense-action-wrapper:hover .action-button-tooltip,
    .defense-action-wrapper:focus .action-button-tooltip {
        visibility: visible;
        opacity: 1;
    }

    .potions-button:hover:not(:disabled) {
        background-color: rgb(26, 143, 41, 0.250);
        outline: 3px solid rgb(26, 143, 41);
        outline-offset: -1px;
    }

    .health-bar-container {
        display: flex;
        width: 100%;
        flex-direction: column;
        align-items: center;
    }

    .health-bar {
        width: 80%;
        height: 20px;
        background: #333;
        border-radius: 20px;
        margin: 8px;
    }

    .health-fill {
        height: 100%;
        transition: width 0.7s ease, background-color 0.7s ease;
        border-radius: 20px;
    }

    .experience-bar-container {
        display: flex;
        width: 100%;
        flex-direction: row;
        align-items: center;
        justify-content: center;
    }

    .experience-bar {
        width: 80%;
        height: 5px;
        background: #333;
        border-radius: 20px;
        margin: 8px;
    }

    .experience-fill {
        height: 100%;
        transition: width 0.4s ease, background-color 0.4s ease;
        border-radius: 20px;
    }

    @media (max-width: 640px) {
        
        .isekai-game {
            padding: 0px;
        }

        .dungeon-game {
            max-height: max-content;
            flex-direction: column;
            align-items: center;
        }

        .dungeon-game-container {
            width: 100%;
        }

        .informations-details-container {
            padding: 0;
        }

        .image_url_monster {
            width: 60px;
            height: 60px;
        }

        .informations-monster-details-container {
            justify-content: space-around;
        }

        .count-monsters-title {
            top: 22px;
        }

        .enemy-type-title {
            top: 22px;
        }

        .current-action-title {
            width: 100%;
            margin: 5px 0px;
            padding: 0px;
        }

        .current-evenement {
            width: 100%;
            margin: 5px 0px;
            padding: 0px;
        }
        
        .current-turns-container {
            width: 100%;
            margin: 5px 0px 5px 0px;
        }

        .informations-user-adventurer-stats {
            flex-direction: column;
        }

        .user-adventurer-title-container {
            margin: 0px;
            flex-flow: wrap;
            height: auto;
            gap: 0px;
            min-height: 50px;
        }

        .user-level {
            position: absolute;
            top: 0px;
            left: 5px;
        }

        .user-class-title {
            justify-content: flex-start;
            position: static;
            margin: 10px 0px 0px 5px;
        }

        .user-adventurer-title {
            position: absolute;
            top: 10px;
            right: 5px;
        }

        .experience-bar-container {
            flex-direction: column;
        }

        .action-button {
            aspect-ratio: 1 / 1;
            margin: 0px;
            padding: 8px;
            text-align: center;
        }

        .action-button-tooltip {
            top: 0px;
            left: 0px;
            width: 100%;
            height: 100%;
            max-width: 100%;
            margin: 0px;
            padding: 0px;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            box-sizing: border-box;
            z-index: 10;
            transform: none;
            right: auto;
        }

    }

</style>
