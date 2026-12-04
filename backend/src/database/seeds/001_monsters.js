// Fonction qui ajoute une liste de monstres dans la base de données.
export async function seed(knex) {

    await knex("monsters").insert([
        {
            slug: "forest_slime",
            name: "Slime de Forêt",
            description: "Un petit monstre gélatineux et au couleur de la forêt (vert-bleu), vivant dans le donjon de la forêt.",
            health: 25,
            max_health: 25,
            attack: 10,
            defense: 5,
            experience_reward: 50
        },
        {
            slug: "ruins_slime",
            name: "Slime de Ruine",
            description: "Un petit monstre gélatineux et au couleur du sable (beige-gris), vivant dans le donjon des ruines.",
            health: 30,
            max_health: 30,
            attack: 15,
            defense: 10,
            experience_reward: 60
        },
        {
            slug: "citadel_slime",
            name: "Slime de la Citadelle",
            description: "Un petit monstre gélatineux et au couleur de la citadelle (beige-vert), vivant dans le donjon de la Citadelle.",
            health: 35,
            max_health: 35,
            attack: 20,
            defense: 15,
            experience_reward: 70
        },
        {
            slug: "abyss_slime",
            name: "Slime d'abysse",
            description: "Un petit monstre gélatineux et au couleur des abysses (bleu-nuit), vivant dans le donjon de l'Abysse.",
            health: 40,
            max_health: 40,
            attack: 25,
            defense: 20,
            experience_reward: 80
        },
        {
            slug: "dragon_lair_slime",
            name: "Slime draconique",
            description: "Un petit monstre gélatineux et au couleur de l'antre (rouge-orange), vivant dans le donjon de l'antre du dragon.",
            health: 45,
            max_health: 45,
            attack: 30,
            defense: 25,
            experience_reward: 90
        },
        {
            slug: "void_realm_slime",
            name: "Slime du vide",
            description: "Un petit monstre gélatineux et au couleur du royaume du vide (violet-noir), vivant dans le donjon du royaume du vide.",
            health: 50,
            max_health: 50,
            attack: 35,
            defense: 30,
            experience_reward: 100
        },
        {
            slug: "simple_gobelin",
            name: "Gobelin Simple",
            description: "Un petit guerrier à la peau verte, qui utilise des armes pour combattre et est très rusé pour piéger ces ennemies.",
            health: 35,
            max_health: 35,
            attack: 15,
            defense: 10,
            experience_reward: 80
        },
        {
            slug: "tough_gobelin",
            name: "Gobelin Coriace",
            description: "Un Gobelin simple amélioré encore plus rusé et un peu plus fort...",
            health: 80,
            max_health: 80,
            attack: 20,
            defense: 15,
            experience_reward: 100
        },
        {
            slug: "mummy_ruins",
            name: "Momie des Ruines",
            description: "Une momie qui attaque au moindre contact : elle est possédée par une étrange âme. On dit que l'origine de cette créature viendrait du donjon des ruines englouties.",
            health: 80,
            max_health: 80,
            attack: 30,
            defense: 25,
            experience_reward: 150
        },
        {
            slug: "corrupt_knight",
            name: "Chevalier corrompu de la Citadelle",
            description: "Un chevalier qui attaque au moindre contact : il est possédé par une étrange âme ténébreuse. On dit que l'origine de ce chevalier a été corrompue il y a très longtemps par un mage machiavélique.",
            health: 80,
            max_health: 80,
            attack: 40,
            defense: 35,
            experience_reward: 200
        },
        {
            slug: "electric_jellyfish_abyss",
            name: "Méduse Abyssale",
            description: "Une méduse électrique qui attaque au moindre contact. On dit que l'origine de cette créature viendrait du donjon des abysses et qu'il serait venu d'une autre planète.",
            health: 100,
            max_health: 100,
            attack: 50,
            defense: 45,
            experience_reward: 250
        },
        {
            slug: "dragon_salamender",
            name: "Salamandre draconique",
            description: "Une salamandre de feu aux allures de petit dragon à écailles qui attaque au moindre contact. On dit que l'origine de cette créature viendrait de la naissance d'une salamandre qui meurt dans la lave du donjon de l'antre du dragon.",
            health: 120,
            max_health: 120,
            attack: 60,
            defense: 55,
            experience_reward: 300
        },
        {
            slug: "void_golem",
            name: "Golem du vide",
            description: "Un golem composé d'étranges morceaux, de vide et d'un esprit maléfique en lui, qui attaque au moindre contact. On dit que l'origine de cette créature viendrait de la gravité de ce donjon du vide, qui a décomposé le golem et pris vie d'un esprit de son corps détruit.",
            health: 150,
            max_health: 150,
            attack: 70,
            defense: 60,
            experience_reward: 350
        }
    ])
    .onConflict("slug")
    .merge();
};
