// Importation de la fonction de création des erreurs HTTP.
import { createHttpError } from "../../utils/errors.js";

// Importation du repository liés à la gestion du combat du donjon en cours.
import * as dungeonCombatRepository from "../../repositories/game/dungeonCombatRepository.js";

// Importation des fonctions utilitaires pour les statistiques du joueur et les butins des monstres.
import { getExperienceNextLevel, getStatsNextLevelForClass } from "../../utils/characterStats.js";
import { generateMonsterLoots } from "../../utils/monsterLootUtils.js";

// Constante qui convertit (normalise) les différentes propriétés en nombre pour uniformiser les données du combat.
export const normalizeProgress = (progress) => ({
    ...progress,
    level: Number(progress.level),
    experience: Number(progress.experience),
    experiences_next_level: Number(progress.experiences_next_level),
    gold: Number(progress.gold),
    health: Number(progress.health),
    max_health: Number(progress.max_health),
    attack: Number(progress.attack),
    defense: Number(progress.defense)
});

// Génère et retourne la réponse structurée du combat avec l'état actuel du joueur, du monstre et la progression du donjon.
const createCombatResponse = (run, progress, status = "active", gold = 0) => {

    const monster = run.monsters[run.monster_index] ?? null;

    return {
        combat: {
            dungeon_id: run.dungeon_id,
            monster_index: run.monster_index,
            monster_count: run.monsters.length,
            monster,
            monster_health: run.monster_health,
            player_health: run.player_health,
            monster_defense: run.monster_defense,
            player_defense: run.player_defense,
            turn: run.turn,
            combat_history: run.combat_history,
            loots_obtained: run.loots_obtained,
            potion_used: run.potion_used,
            skill_used: run.skill_used,
            status,
            gold
        },
        progress
    };
};

// Ajoute une entrée à l'historique du combat avec les informations de l'action effectuée.
const addHistory = (run, message, attacker = "user", metadata = {}) => {
    run.combat_history.unshift({ turn: run.turn, message, attacker, ...metadata });
};

// Attribue l'expérience gagnée au joueur et applique les évolutions de statistiques en cas de montée de niveau.
export const applyExperience = async (connection, userId, progress, experienceGained) => {

    let remainingExperience = progress.experience + experienceGained;
    let userClass = null;

    while (remainingExperience >= progress.experiences_next_level) {

        remainingExperience -= progress.experiences_next_level;

        progress.level += 1;
        progress.experiences_next_level = getExperienceNextLevel(progress.level);

        if (userClass === null) {
            userClass = await dungeonCombatRepository.findUserClass(connection, userId);
        }

        const nextStats = getStatsNextLevelForClass(userClass, progress.level);
        const healthGain = nextStats.max_health - progress.max_health;

        progress.attack = nextStats.attack;
        progress.defense = nextStats.defense;
        progress.max_health = nextStats.max_health;
        progress.health = Math.min(progress.max_health, progress.health + healthGain);
    }

    progress.experience = remainingExperience;
};

// Enregistre la progression actuelle du joueur en base de données.
const updateProgress = async (connection, userId, progress) => {
    await dungeonCombatRepository.updateProgress(connection, userId, progress);
};

// Attribue les récompenses du monstre vaincu, génère son butin et ajoute les gains à l'historique du combat.
const grantMonsterRewards = async (connection, userId, run, progress, monster) => {

    await applyExperience(connection, userId, progress, monster.experience_reward);

    run.player_health = progress.health;

    const generatedLoots = generateMonsterLoots(
        await dungeonCombatRepository.findMonsterLoots(connection, monster.id)
    );

    let rewardMessage = `Le monstre ${monster.name} a été vaincu. Vous recevez ${monster.experience_reward} points d'expérience`;

    if (generatedLoots.length > 0) {
        await dungeonCombatRepository.addItemsToInventory(connection, userId, generatedLoots);

        run.loots_obtained.push({ monsterName: monster.name, obtainedLoots: generatedLoots });

        const lootMessage = generatedLoots.map((loot) => `${loot.loot_name} x${loot.quantity}`).join(", ");

        rewardMessage += ` et obtenez : ${lootMessage}.`;
    } else {
        rewardMessage += ", mais aucun butin n'a été reçu.";
    }

    addHistory(run, rewardMessage, "system", { experience_reward: monster.experience_reward });
};

// POST /game-progress/dungeons/:id/combat
export const startDungeonCombat = async (userId, dungeonId) => {

    return dungeonCombatRepository.withTransaction(async (connection) => {

        const progressRow = await dungeonCombatRepository.findProgress(connection, userId, { forUpdate: true });

        if (!progressRow) {
            throw createHttpError(404, "Progression de jeu introuvable");
        }

        let progress = normalizeProgress(progressRow);
        let activeRun = await dungeonCombatRepository.findActiveRun(connection, userId, { forUpdate: true });

        if (activeRun) {

            if (activeRun.dungeon_id !== dungeonId) {
                throw createHttpError(409, "Un donjon est déjà en cours. Terminez-le avant d'en commencer un autre.");
            }

            await dungeonCombatRepository.ensureUserDungeonStats(connection, userId, dungeonId);

            return createCombatResponse(activeRun, progress);
        }

        const dungeon = await dungeonCombatRepository.findDungeon(connection, dungeonId);

        if (!dungeon) {
            throw createHttpError(404, "Donjon introuvable ou indisponible");
        }

        if (progress.level < Number(dungeon.required_level)) {
            throw createHttpError(403, "Niveau insuffisant pour entrer dans ce donjon");
        }

        const monsters = await dungeonCombatRepository.findDungeonMonsters(connection, dungeonId);

        if (monsters.length === 0) {
            throw createHttpError(409, "Ce donjon ne contient aucun monstre disponible");
        }

        if (progress.health <= 0) {
            throw createHttpError(409, "Votre aventurier n'a plus de points de vie");
        }

        await dungeonCombatRepository.ensureUserDungeonStats(connection, userId, dungeonId);

        activeRun = {
            dungeon_id: dungeonId,
            monsters,
            gold_min: Number(dungeon.gold_min),
            gold_max: Number(dungeon.gold_max),
            monster_index: 0,
            monster_health: monsters[0].max_health,
            player_health: progress.health,
            monster_defense: 0,
            player_defense: 0,
            turn: 1,
            potion_used: false,
            skill_used: false,
            combat_history: [{
                turn: 1,
                message: `Le monstre ${monsters[0].name} apparaît !`,
                attacker: "system"
            }],
            loots_obtained: []
        };

        await dungeonCombatRepository.createActiveRun(connection, userId, dungeonId, activeRun);

        return createCombatResponse(activeRun, progress);
    });
};

// POST /game-progress/dungeons/:id/combat/actions
export const performDungeonCombatAction = async (userId, dungeonId, action, expectedTurn) => {

    return dungeonCombatRepository.withTransaction(async (connection) => {

        const progressRow = await dungeonCombatRepository.findProgress(connection, userId, { forUpdate: true });

        if (!progressRow) {
            throw createHttpError(404, "Progression de jeu introuvable");
        }

        const progress = normalizeProgress(progressRow);

        const run = await dungeonCombatRepository.findActiveRun(connection, userId, { forUpdate: true });

        if (!run || run.dungeon_id !== dungeonId) {
            throw createHttpError(404, "Aucun combat actif pour ce donjon");
        }

        if (expectedTurn < run.turn) {
            return createCombatResponse(run, progress);
        }

        if (expectedTurn !== run.turn) {
            throw createHttpError(409, "Le tour du combat a changé. Rechargez l'état du combat.");
        }

        const monster = run.monsters[run.monster_index];

        if (!monster) {
            throw createHttpError(409, "État de combat invalide");
        }

        // 1. TOUR DU JOUEUR
        if (action === "attack" || action === "skill") {

            const isSkill = action === "skill";

            if (isSkill && run.skill_used) {
                throw createHttpError(409, "Vous avez déjà utilisé votre compétence dans ce donjon.");
            }

            const attackPower = progress.attack * (isSkill ? 2 : 1);
            const damage = Math.max(0, attackPower - run.monster_defense);

            run.monster_health = Math.max(0, run.monster_health - damage);
            // Le monstre a reçu une attaque : son bouclier est consommé
            run.monster_defense = 0;

            if (isSkill) {
                run.skill_used = true;
                addHistory(run, `Vous lancez votre compétence sur ${monster.name} et infligez ${damage} dégâts !`);
            } else {
                addHistory(run, `Vous attaquez ${monster.name} et infligez ${damage} dégâts !`);
            }

            if (run.monster_health === 0) {

                await grantMonsterRewards(connection, userId, run, progress, monster);

                run.monster_index += 1;
                // run.player_defense = 0;

                if (run.monster_index === run.monsters.length) {

                    const gold = Math.floor(Math.random() * (run.gold_max - run.gold_min + 1)) + run.gold_min;

                    progress.gold += gold;
                    progress.health = progress.max_health;
                    run.player_health = progress.health;
                    run.turn += 1;

                    addHistory(run, `Victoire ! Vous recevez ${gold} pièces d'or et récupérez tous vos PV.`, "system");

                    await updateProgress(connection, userId, progress);
                    await dungeonCombatRepository.recordUserDungeonResult(connection, userId, dungeonId, "victory");
                    await dungeonCombatRepository.deleteActiveRun(connection, userId);

                    return createCombatResponse(run, progress, "victory", gold);
                }

                const nextMonster = run.monsters[run.monster_index];

                run.monster_health = nextMonster.max_health;
                run.monster_defense = 0; // Le nouveau monstre arrive sans défense
                run.turn += 1;

                addHistory(run, `Le monstre ${nextMonster.name} apparaît !`, "system");

                await updateProgress(connection, userId, progress);
                await dungeonCombatRepository.updateActiveRun(connection, userId, run);

                return createCombatResponse(run, progress);
            }

        } else if (action === "defend") {

            if (run.player_defense > 0) {
                throw createHttpError(409, "Vous avez déjà une protection active.");
            }

            run.player_defense = progress.defense;

            addHistory(run, `Vous vous protégez et obtenez ${run.player_defense} points de défense !`);

        } else if (action === "potion") {

            if (run.potion_used) {
                throw createHttpError(409, "Vous avez déjà utilisé votre potion dans ce donjon.");
            }

            if (run.player_health >= progress.max_health) {
                throw createHttpError(409, "Vos points de vie sont déjà au maximum.");
            }

            const healing = Math.min(
                Math.ceil(progress.max_health / 2),
                progress.max_health - run.player_health
            );

            run.player_health += healing;
            run.potion_used = true;

            addHistory(run, `Vous utilisez une potion et récupérez ${healing} PV !`);

        } else {
            throw createHttpError(400, "Action de combat invalide");
        }

        run.turn += 1;

        // 2. TOUR DU MONSTRE
        const wasDefending = run.monster_defense > 0;

        if (wasDefending) {
            run.monster_defense = 0;
            addHistory(run, `La protection de ${monster.name} se dissipe.`, "system");
        }

        if (run.monster_defense > 0 || Math.random() < 0.65) {

            const damage = Math.max(0, monster.attack - run.player_defense);

            run.player_health = Math.max(0, run.player_health - damage);
            run.player_defense = 0; // Le joueur a reçu une attaque : son bouclier est consommé

            addHistory(run, `Le monstre vous attaque et vous inflige ${damage} dégâts !`, "monster");

            if (run.player_health === 0) {

                progress.health = progress.max_health;
                progress.gold += 1;
                run.turn += 1;

                addHistory(run, `Vous avez été vaincu par ${monster.name}. Vous recevez 1 pièce d'or et récupérez tous vos PV.`, "system");

                await updateProgress(connection, userId, progress);
                await dungeonCombatRepository.recordUserDungeonResult(connection, userId, dungeonId, "defeat");
                await dungeonCombatRepository.deleteActiveRun(connection, userId);

                return createCombatResponse(run, progress, "defeat", 1);
            }

        } else {

            run.monster_defense = monster.defense;

            addHistory(run, `Le monstre se protège et obtient ${run.monster_defense} points de défense.`, "monster");
        }

        run.turn += 1;
        progress.health = run.player_health;

        await updateProgress(connection, userId, progress);
        await dungeonCombatRepository.updateActiveRun(connection, userId, run);

        return createCombatResponse(run, progress);
    });
};
