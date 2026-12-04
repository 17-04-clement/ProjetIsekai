// Exécute les modifications de la base de données (création de tables, ajout de colonnes, modifications de structure, etc.).
export async function up(knex) {

    await knex.schema.createTable("monsters", (table) => {

        table.increments("id").unsigned().primary();

        table.string("slug", 64).notNullable().unique();
        table.string("name", 100).notNullable();
        table.string("description", 2000).notNullable();
        table.text("image_url").nullable();
        table.integer("health").unsigned().notNullable();
        table.integer("max_health").unsigned().notNullable();
        table.integer("attack").unsigned().notNullable();
        table.integer("defense").unsigned().notNullable();
        table.integer("experience_reward").unsigned().notNullable().defaultTo(0);
        table.boolean("is_available").notNullable().defaultTo(false);

        table.timestamp("created_at")
            .notNullable()
            .defaultTo(knex.fn.now());
        table.timestamp("updated_at")
            .notNullable()
            .defaultTo(knex.raw("CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"));
    });
};

// Annule les modifications effectuées par la fonction up afin de revenir à l'état précédent de la base de données.
export async function down(knex) {
    await knex.schema.dropTableIfExists("monsters");
};
