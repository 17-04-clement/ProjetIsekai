// Constante contenant les points de vie de base de chaque classe (Object.freeze() empêche toute modification de ses propriétés).
const baseHealthByClass = Object.freeze({
    guerrier: 120,
    tank: 140,
    archer: 90,
    mage: 80,
    voleur: 90,
    invocateur: 85,
    soigneur: 100,
    nain: 130,
    fermier: 110
});

// Fonction retournant les points de vie de base associés à une classe (Retourne 100 si la classe n'est pas répertoriée).
export const getBaseHealthForClass = (className) => baseHealthByClass[String(className).toLowerCase()] ?? 100;
