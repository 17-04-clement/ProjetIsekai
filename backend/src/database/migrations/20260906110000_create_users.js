// Exécute les modifications de la base de données (création de tables, ajout de colonnes, modifications de structure, etc.).
export async function up(knex) {

    await knex.schema.createTable("users", (table) => {

        table.increments("id").primary();

        table.string("lastname", 100).notNullable();
        table.string("firstname", 100).notNullable();
        table.string("email", 255).notNullable();
        table.string("password", 255).notNullable();
        table.integer("age").unsigned().notNullable();
        table.text("story", "text").notNullable();
        table.string("gender", 30).notNullable();
        table.string("weapon", 100).notNullable();
        table.string("class", 100).notNullable();
        table.string("role", 50).notNullable().defaultTo("user");

        table.timestamp("created_at")
            .notNullable()
            .defaultTo(knex.fn.now());
        table.timestamp("updated_at")
            .notNullable()
            .defaultTo(knex.raw("CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"));

        table.unique(["email"], { indexName: "uq_users_email" });
    });
};

// Annule les modifications effectuées par la fonction up afin de revenir à l'état précédent de la base de données.
export async function down(knex) {
    await knex.schema.dropTableIfExists("users");
};
