export async function seed(knex) {
    await knex("monsters").insert([
        {
            slug: "forest_slime",
            name: "Slime de Forêt",
            description: "Un petit monstre gélatineux et au couleur de la forêt (vert-bleu), vivant dans le donjon de la forêt.",
            max_health: 20,
            attack: 5,
            defense: 2,
            experience_reward: 5
        },
        {
            slug: "ruins_slime",
            name: "Slime de Ruine",
            description: "Un petit monstre gélatineux et au couleur du sable (beige-gris), vivant dans le donjon des ruines.",
            max_health: 25,
            attack: 10,
            defense: 4,
            experience_reward: 10
        },
        {
            slug: "citadel_slime",
            name: "Slime de la Citadelle",
            description: "Un petit monstre gélatineux et au couleur de la citadelle (beige-vert), vivant dans le donjon de la Citadelle.",
            max_health: 30,
            attack: 15,
            defense: 6,
            experience_reward: 15
        },
        {
            slug: "abyss_slime",
            name: "Slime d'abysse",
            description: "Un petit monstre gélatineux et au couleur des abysses (bleu-nuit), vivant dans le donjon de l'Abysse.",
            max_health: 35,
            attack: 20,
            defense: 8,
            experience_reward: 20
        },
        {
            slug: "dragon_lair_slime",
            name: "Slime draconique",
            description: "Un petit monstre gélatineux et au couleur de l'antre (rouge-orange), vivant dans le donjon de l'antre du dragon.",
            max_health: 40,
            attack: 25,
            defense: 10,
            experience_reward: 25
        },
        {
            slug: "void_realm_slime",
            name: "Slime du vide",
            description: "Un petit monstre gélatineux et au couleur du royaume du vide (violet-noir), vivant dans le donjon du royaume du vide.",
            max_health: 50,
            attack: 30,
            defense: 12,
            experience_reward: 30
        },
        {
            slug: "simple_gobelin",
            name: "Gobelin Simple",
            description: "Un petit guerrier à la peau verte, qui utilise des armes pour combattre et est très rusé pour piéger ces ennemies.",
            max_health: 30,
            attack: 10,
            defense: 5,
            experience_reward: 20
        },
        {
            slug: "tough_gobelin",
            name: "Gobelin Coriace",
            description: "Un Gobelin simple amélioré encore plus rusé et un peu plus fort...",
            max_health: 60,
            attack: 20,
            defense: 10,
            experience_reward: 40
        },
        {
            slug: "mummy_ruins",
            name: "Momie des Ruines",
            description: "Une momie qui attaque au moindre contact : elle est possédée par une étrange âme. On dit que l'origine de cette créature viendrait du donjon des ruines englouties.",
            max_health: 60,
            attack: 20,
            defense: 20,
            experience_reward: 60
        },
        {
            slug: "corrupt_knight",
            name: "Chevalier corrompu de la Citadelle",
            description: "Un chevalier qui attaque au moindre contact : il est possédé par une étrange âme ténébreuse. On dit que l'origine de ce chevalier a été corrompue il y a très longtemps par un mage machiavélique.",
            max_health: 80,
            attack: 30,
            defense: 20,
            experience_reward: 60
        },
        {
            slug: "electric_jellyfish_abyss",
            name: "Méduse Abyssale",
            description: "Une méduse électrique qui attaque au moindre contact. On dit que l'origine de cette créature viendrait du donjon des abysses et qu'il serait venu d'une autre planète.",
            max_health: 100,
            attack: 30,
            defense: 10,
            experience_reward: 80
        },
        {
            slug: "dragon_salamender",
            name: "Salamandre draconique",
            description: "Une salamandre de feu aux allures de petit dragon à écailles qui attaque au moindre contact. On dit que l'origine de cette créature viendrait de la naissance d'une salamandre qui meurt dans la lave du donjon de l'antre du dragon.",
            max_health: 120,
            attack: 30,
            defense: 40,
            experience_reward: 100
        },
        {
            slug: "void_golem",
            name: "Golem du vide",
            description: "Un golem composé d'étranges morceaux, de vide et d'un esprit maléfique en lui, qui attaque au moindre contact. On dit que l'origine de cette créature viendrait de la gravité de ce donjon du vide, qui a décomposé le golem et pris vie d'un esprit de son corps détruit.",
            max_health: 140,
            attack: 40,
            defense: 40,
            experience_reward: 150
        }
    ])
    .onConflict("slug")
    .merge();
}
