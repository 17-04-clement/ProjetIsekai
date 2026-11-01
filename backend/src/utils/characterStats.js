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

export const getBaseHealthForClass = (className) =>
    baseHealthByClass[String(className).toLowerCase()] ?? 100;
