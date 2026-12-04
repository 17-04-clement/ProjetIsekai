// Exécute les modifications de la base de données (création de tables, ajout de colonnes, modifications de structure, etc.).
export async function up(knex) {

    await knex.schema.createTable("password_reset_tokens", (table) => {

        table.increments("id").primary();

        table
            .integer("user_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("users")
            .onDelete("CASCADE");

        table.string("token_hash", 255).notNullable();

        table.timestamp("expires_at").notNullable();

        table.timestamp("created_at")
            .notNullable()
            .defaultTo(knex.fn.now());

        table.index(["user_id"]);
        table.index(["token_hash"]);
    });
};

// Annule les modifications effectuées par la fonction up afin de revenir à l'état précédent de la base de données.
export async function down(knex) {
    await knex.schema.dropTableIfExists("password_reset_tokens");
};
