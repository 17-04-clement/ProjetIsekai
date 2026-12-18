// Exécute les modifications de la base de données (création de tables, ajout de colonnes, modifications de structure, etc.).
export async function up(knex) {

    await knex.schema.createTable("game_shop_inventory", (table) => {

        table.increments("id").primary();

        table.integer("item_id").unsigned().notNullable();
        table.integer("price").unsigned().notNullable();
        table.boolean("is_available").notNullable().defaultTo(false);

        table.timestamp("created_at")
            .notNullable()
            .defaultTo(knex.fn.now());
        table.timestamp("updated_at").notNullable()
            .defaultTo(knex.raw(
                "CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"
            ));

        table.foreign("item_id").references("items.id").onDelete("CASCADE");

        table.unique(["item_id"]);
    });
};

// Annule les modifications effectuées par la fonction up afin de revenir à l'état précédent de la base de données.
export async function down(knex) {
    await knex.schema.dropTableIfExists("game_shop_inventory");
};
