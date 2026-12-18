// Fonction qui ajoute une liste d'objet dans la base de données.
export async function seed(knex) {

    await knex("items").insert([
        {
            slug: "slime_gel",
            name: "Gelée de slime",
            type: "Ressource",
            sell_price: "1",
            effect_type: null,
            effect_value: null,
            description: "Une substance gélatineuse récupérée sur un slime."
        },
        {
            slug: "goblin_tooth",
            name: "Dent de gobelin",
            type: "Ressource",
            sell_price: "1",
            effect_type: null,
            effect_value: null,
            description: "Une dent abîmée récupérée sur un simple gobelin."
        },
        {
            slug: "goblin_loincloth",
            name: "Pagne de gobelin",
            type: "Ressource",
            sell_price: "2",
            effect_type: null,
            effect_value: null,
            description: "Une pagne abîmée et craqué récupérée sur un simple gobelin."
        },
        {
            slug: "goblin_frontal_gemstone",
            name: "Gemme frontal de gobelin",
            type: "Ressource",
            sell_price: "10",
            effect_type: null,
            effect_value: null,
            description: "Une gemme qui vient du front du gobelin coriace, qui peut se vendre a un certain prix."
        },
        {
            slug: "ancient_bandage",
            name: "Bandelette ancienne",
            type: "Ressource",
            sell_price: "10",
            effect_type: null,
            effect_value: null,
            description: "Une bandelette usée provenant d'une momie."
        },
        {
            slug: "cursed_armor_fragment",
            name: "Fragment d'armure corrompue",
            type: "Ressource",
            sell_price: "10",
            effect_type: null,
            effect_value: null,
            description: "Un morceau d'armure marqué par une magie sombre."
        },
        {
            slug: "abyssal_essence",
            name: "Essence abyssale",
            type: "Ressource",
            sell_price: "10",
            effect_type: null,
            effect_value: null,
            description: "Une essence étrange laissée par une créature des abysses."
        },
        {
            slug: "dragon_scale",
            name: "Écaille draconique",
            type: "Ressource",
            sell_price: "10",
            effect_type: null,
            effect_value: null,
            description: "Une écaille résistante provenant d'une salamandre draconique."
        },
        {
            slug: "void_crystal",
            name: "Cristal du vide",
            type: "Ressource",
            sell_price: "10",
            effect_type: null,
            effect_value: null,
            description: "Un cristal instable imprégné de l'énergie du vide."
        },
        {
            slug: "potion_100xp",
            name: "Potion +100 XP",
            type: "Potion",
            sell_price: 500,
            effect_type: "grant_experience",
            effect_value: 100,
            description: "Une potion qui permet d'augmenter un peu son expérience de 100xp."
        },
        {
            slug: "potion_500xp",
            name: "Potion +500 XP",
            type: "Potion",
            sell_price: 1000,
            effect_type: "grant_experience",
            effect_value: 500,
            description: "Une potion qui permet d'augmenter un peu son expérience de 500xp."
        },
        {
            slug: "potion_1000xp",
            name: "Potion +1000 XP",
            type: "Potion",
            sell_price: 2500,
            effect_type: "grant_experience",
            effect_value: 1000,
            description: "Une potion qui permet d'augmenter un peu son expérience de 1000xp."
        },
    ])
    .onConflict("slug")
    .merge();
};
