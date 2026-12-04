// Constante contenant les points de vie de base de chaque classe (Object.freeze() empêche toute modification de ses propriétés).
const baseHealthByClass = Object.freeze({
    guerrier: 100,
    tank: 125,
    nain: 115,
    soigneur: 95,
    archer: 90,
    voleur: 85,
    invocateur: 85,
    fermier: 85,
    mage: 80
});

// Constante contenant les points d'attaque de base de chaque classe (Object.freeze() empêche toute modification de ses propriétés).
const baseAttackByClass = Object.freeze({
    mage: 13,
    voleur: 13,
    archer: 12,
    guerrier: 10,
    nain: 9,
    invocateur: 9,
    tank: 7,
    fermier: 7,
    soigneur: 6
});

// Constante contenant les points de défense de base de chaque classe (Object.freeze() empêche toute modification de ses propriétés).
const baseDefenseByClass = Object.freeze({
    tank: 15,
    nain: 13,
    guerrier: 10,
    soigneur: 8,
    archer: 8,
    voleur: 8,
    invocateur: 8,
    fermier: 7,
    mage: 6
});

// Constante contenant les multiplicateurs par classe (1 = référence équilibrée du Guerrier)
const progressionByClass = Object.freeze({
    guerrier:   { health: 1.0, attack: 1.0, defense: 1.0 },
    tank:       { health: 1.3, attack: 0.8, defense: 1.5 },
    archer:     { health: 0.8, attack: 1.3, defense: 0.7 },
    mage:       { health: 0.7, attack: 1.4, defense: 0.8 },
    voleur:     { health: 0.8, attack: 1.3, defense: 0.8 },
    invocateur: { health: 0.8, attack: 1.2, defense: 0.9 },
    soigneur:   { health: 1.0, attack: 0.6, defense: 1.1 },
    nain:       { health: 1.2, attack: 0.9, defense: 1.2 },
    fermier:    { health: 0.9, attack: 0.8, defense: 0.9 }
});

// Fonction retournant les points de vie de base associés à une classe (Retourne 100 si la classe n'est pas répertoriée).
export const getBaseHealthForClass = (className) => baseHealthByClass[String(className).toLowerCase()] ?? 100;

// Fonction retournant les points de vie de base associés à une classe (Retourne 100 si la classe n'est pas répertoriée).
export const getBaseAttackForClass = (className) => baseAttackByClass[String(className).toLowerCase()] ?? 10;

// Fonction retournant les points de vie de base associés à une classe (Retourne 100 si la classe n'est pas répertoriée).
export const getBaseDefenseForClass = (className) => baseDefenseByClass[String(className).toLowerCase()] ?? 10;

// Fonction retournant l'experience total du prochain niveau à atteindre.
export function getExperienceNextLevel(level) { return Math.floor(250 * Math.pow(level, 1.3)); };

// Fonction retournant les statistiques d'un personnage selon sa classe et son niveau.
export function getStatsNextLevelForClass(className, level) {

    const classKey = String(className).toLowerCase();
    const safeLevel = Math.max(1, Number(level) || 1);

    let max_health = getBaseHealthForClass(classKey);
    let attack = getBaseAttackForClass(classKey);
    let defense = getBaseDefenseForClass(classKey);

    const mult = progressionByClass[classKey] ?? { health: 1, attack: 1, defense: 1 };

    for (let lvl = 2; lvl <= safeLevel; lvl++) {

        // 1. Paliers des PV Max
        let bonusHealth = 2;
        if (lvl >= 5 && lvl < 10) bonusHealth = 4;
        else if (lvl >= 10 && lvl < 20) bonusHealth = 8;
        else if (lvl >= 20) bonusHealth = 12;

        // 2. Paliers d'Attaque et de Défense (+1 puis +2 dès le niveau 5, etc.)
        let bonusStat = 1;
        if (lvl >= 5 && lvl < 15) bonusStat = 2;
        else if (lvl >= 15) bonusStat = 3;

        max_health += Math.round(bonusHealth * mult.health);
        attack += Math.round(bonusStat * mult.attack);
        defense += Math.round(bonusStat * mult.defense);
    }

    return { max_health, attack, defense };
};
