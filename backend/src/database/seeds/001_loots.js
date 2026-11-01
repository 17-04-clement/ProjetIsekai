export async function seed(knex) {
    await knex("loots")
        .insert([
            {
                slug: "slime_gel",
                name: "Gelée de slime",
                description: "Une substance gélatineuse récupérée sur un slime."
            },
            {
                slug: "goblin_tooth",
                name: "Dent de gobelin",
                description: "Une dent abîmée récupérée sur un simple gobelin."
            },
            {
                slug: "goblin_loincloth",
                name: "Pagne de gobelin",
                description: "Une pagne abîmée et craqué récupérée sur un simple gobelin."
            },
            {
                slug: "goblin_uncut_gemstone",
                name: "Gemme mal taillée de gobelin",
                description: "Une gemme mal taillé de gobelin récupérée sur un gobelin coriace qui peut se vendre."
            },
            {
                slug: "ancient_bandage",
                name: "Bandelette ancienne",
                description: "Une bandelette usée provenant d'une momie."
            },
            {
                slug: "cursed_armor_fragment",
                name: "Fragment d'armure corrompue",
                description: "Un morceau d'armure marqué par une magie sombre."
            },
            {
                slug: "abyssal_essence",
                name: "Essence abyssale",
                description: "Une essence étrange laissée par une créature des abysses."
            },
            {
                slug: "dragon_scale",
                name: "Écaille draconique",
                description: "Une écaille résistante provenant d'une salamandre draconique."
            },
            {
                slug: "void_crystal",
                name: "Cristal du vide",
                description: "Un cristal instable imprégné de l'énergie du vide."
            }
        ])
        .onConflict("slug")
        .merge();
}
