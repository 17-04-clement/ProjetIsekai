// Exécute les modifications de la base de données (création de tables, ajout de colonnes, modifications de structure, etc.).
export async function up(knex) {

    await knex.schema.createTable("user_dungeon_combat", (table) => {

        table.integer("user_id").unsigned().notNullable().primary();
        table.foreign("user_id").references("users.id").onDelete("CASCADE");

        table.string("dungeon_id").notNullable();
        table.foreign("dungeon_id").references("dungeons.id").onDelete("CASCADE");

        table.json("monsters").notNullable();
        table.integer("gold_min").unsigned().notNullable();
        table.integer("gold_max").unsigned().notNullable();
        table.integer("monster_index").unsigned().notNullable().defaultTo(0);
        table.integer("monster_health").unsigned().notNullable();
        table.integer("player_health").unsigned().notNullable();
        table.integer("monster_defense").unsigned().notNullable().defaultTo(0);
        table.integer("player_defense").unsigned().notNullable().defaultTo(0);
        table.integer("turn").unsigned().notNullable().defaultTo(1);
        table.json("combat_history").notNullable();
        table.json("loots_obtained").notNullable();
        table.boolean("potion_used").notNullable().defaultTo(false);
        table.boolean("skill_used").notNullable().defaultTo(false);

        table.timestamp("updated_at")
            .notNullable()
            .defaultTo(knex.fn.now());
    });
};

// Annule les modifications effectuées par la fonction up afin de revenir à l'état précédent de la base de données.
export async function down(knex) {
    await knex.schema.dropTableIfExists("user_dungeon_combat");
};
