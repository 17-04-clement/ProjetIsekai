// Exécute les modifications de la base de données (création de tables, ajout de colonnes, modifications de structure, etc.).
export async function up(knex) {

    await knex.schema.createTable("user_inventory", (table) => {

        table.increments("id").primary();

        table.integer("user_id").unsigned().notNullable();
        table.integer("item_id").unsigned().notNullable();
        table.integer("quantity").unsigned().notNullable().defaultTo(1);

        table.foreign("user_id").references("users.id").onDelete("CASCADE");
        table.foreign("item_id").references("items.id").onDelete("RESTRICT");

        table.unique(["user_id", "item_id"]);
    });
};

// Annule les modifications effectuées par la fonction up afin de revenir à l'état précédent de la base de données.
export async function down(knex) {
    await knex.schema.dropTableIfExists("user_inventory");
};
