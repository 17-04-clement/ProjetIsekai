// Exécute les modifications de la base de données (création de tables, ajout de colonnes, modifications de structure, etc.).
export async function up(knex) {

    await knex.schema.createTable("dungeons", (table) => {

        table.string("id").primary();

        table.string("name").notNullable();
        table.integer("required_level").unsigned().notNullable();
        table.string("description", 2000).notNullable();
        table.text("image_url").nullable();
        table.integer("gold_min").unsigned().notNullable().defaultTo(0);
        table.integer("gold_max").unsigned().notNullable().defaultTo(0);
        table.boolean("is_active").notNullable().defaultTo(false);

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
    await knex.schema.dropTableIfExists("dungeons");
};
