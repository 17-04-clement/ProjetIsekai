export async function up(knex) {
    await knex.schema.createTable("loots", (table) => {
        table.increments("id").unsigned().primary();
        table.string("slug", 64).notNullable().unique();
        table.string("name", 100).notNullable();
        table.string("description", 1000).notNullable();
        table.text("image_url").nullable();
        table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
        table.timestamp("updated_at")
            .notNullable()
            .defaultTo(knex.raw("CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"));
    });
}

export async function down(knex) {
    await knex.schema.dropTableIfExists("loots");
}
