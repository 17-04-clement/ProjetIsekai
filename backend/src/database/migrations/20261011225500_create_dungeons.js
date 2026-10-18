export async function up(knex) {
    await knex.schema.createTable("dungeons", (table) => {
        table.string("id").primary();
        table.string("name").notNullable();
        table.integer("required_level").unsigned().notNullable();
        table.string("description", 2000).notNullable();
        table.boolean("is_active").notNullable().defaultTo(true);
        table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
        table.timestamp("updated_at")
            .notNullable()
            .defaultTo(knex.raw("CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"));
    });

    await knex("dungeons").insert([
        {
            id: "forest",
            name: "Forêt des murmures",
            required_level: 1,
            description: "Votre première exploration, idéale pour prendre vos marques."
        },
        {
            id: "ruins",
            name: "Ruines englouties",
            required_level: 3,
            description: "Des galeries anciennes où sommeillent de nouveaux dangers."
        },
        {
            id: "citadel",
            name: "Citadelle crépusculaire",
            required_level: 5,
            description: "Un bastion oublié réservé aux aventuriers aguerris."
        },
        {
            id: "abyss",
            name: "Abysses insondables",
            required_level: 7,
            description: "Les profondeurs de l’inconnu, où seuls les plus braves osent s’aventurer."
        },
        {
            id: "dragon_lair",
            name: "Antre du dragon",
            required_level: 10,
            description: "Le repaire d’un dragon légendaire, ultime épreuve pour les héros les plus valeureux."
        },
        {
            id: "void_realm",
            name: "Royaume du Vide",
            required_level: 15,
            description: "Un drôle d’endroit où la gravité se comporte de façon aussi étrange que puissante."
        }
    ]);
}

export async function down(knex) {
    await knex.schema.dropTableIfExists("dungeons");
}
