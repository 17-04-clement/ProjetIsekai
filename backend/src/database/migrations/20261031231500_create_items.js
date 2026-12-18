// Exécute les modifications de la base de données (création de tables, ajout de colonnes, modifications de structure, etc.).
export async function up(knex) {

    await knex.schema.createTable("items", (table) => {

        table.increments("id").unsigned().primary();

        table.string("slug", 64).notNullable().unique();
        table.string("name", 100).notNullable();
        table.string("type", 100).notNullable();
        table.integer("sell_price").unsigned().notNullable();
        table.string("effect_type", 100).nullable();
        table.integer("effect_value").unsigned().nullable();
        table.string("description", 1000).notNullable();
        table.text("image_url").nullable();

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
    await knex.schema.dropTableIfExists("items");
};
