// Exécute les modifications de la base de données (création de tables, ajout de colonnes, modifications de structure, etc.).
export async function up(knex) {

    await knex.schema.createTable("user_dungeons", (table) => {

        table.integer("user_id").unsigned().notNullable();
        table.string("dungeon_id").notNullable();
        table.integer("victory_count").unsigned().notNullable().defaultTo(0);
        table.integer("defeat_count").unsigned().notNullable().defaultTo(0);
        table.boolean("explored").notNullable().defaultTo(false);
        table.timestamp("last_entered_at").nullable();

        table.primary(["user_id", "dungeon_id"]);

        table.foreign("user_id").references("users.id").onDelete("CASCADE");
        table.foreign("dungeon_id").references("dungeons.id").onDelete("CASCADE");
    });

    // Colonne calculée automatiquement par MySQL.
    await knex.raw(`
        ALTER TABLE user_dungeons
        ADD COLUMN total_runs_count INT UNSIGNED
        GENERATED ALWAYS AS (victory_count + defeat_count) STORED
    `);
};

// Annule les modifications effectuées par la fonction up afin de revenir à l'état précédent de la base de données.
export async function down(knex) {
    await knex.schema.dropTableIfExists("user_dungeons");
};
