// Fonction qui ajoute une liste de donjons dans la base de données.
export async function seed(knex) {

    await knex("dungeons").insert([
        {
            id: "forest",
            name: "Forêt des murmures",
            required_level: 1,
            description: "Votre première exploration, idéale pour prendre vos marques.",
            is_active: false,
            gold_min: 5,
            gold_max: 10
        },
        {
            id: "ruins",
            name: "Ruines englouties",
            required_level: 5,
            description: "Des galeries anciennes où sommeillent de nouveaux dangers.",
            is_active: false,
            gold_min: 15,
            gold_max: 20
        },
        {
            id: "citadel",
            name: "Citadelle crépusculaire",
            required_level: 10,
            description: "Un bastion oublié réservé aux aventuriers aguerris.",
            is_active: false,
            gold_min: 20,
            gold_max: 25
        },
        {
            id: "abyss",
            name: "Abysses insondables",
            required_level: 15,
            description: "Les profondeurs de l’inconnu, où seuls les plus braves osent s’aventurer.",
            is_active: false,
            gold_min: 30,
            gold_max: 35
        },
        {
            id: "dragon_lair",
            name: "Antre du dragon",
            required_level: 20,
            description: "Le repaire d’un dragon légendaire, ultime épreuve pour les héros les plus valeureux.",
            is_active: false,
            gold_min: 40,
            gold_max: 45
        },
        {
            id: "void_realm",
            name: "Royaume du Vide",
            required_level: 25,
            description: "Un drôle d’endroit où la gravité se comporte de façon aussi étrange que puissante.",
            is_active: false,
            gold_min: 50,
            gold_max: 55
        }
    ])
    .onConflict("id")
    .merge();
};
