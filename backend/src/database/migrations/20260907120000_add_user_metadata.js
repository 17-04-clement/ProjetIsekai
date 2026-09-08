export async function up(knex) {
    await knex.schema.alterTable("users", (table) => {
        table.string("role", 50).notNullable().defaultTo("user");
        table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
        table.timestamp("updated_at")
            .notNullable()
            .defaultTo(knex.raw("CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"));
    });
}

export async function down(knex) {
    await knex.schema.alterTable("users", (table) => {
        table.dropColumn("updated_at");
        table.dropColumn("created_at");
        table.dropColumn("role");
    });
}