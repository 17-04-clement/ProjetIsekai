export async function up(knex) {
    await knex.schema.createTable("dungeons", (table) => {
        table.string("id").primary();
        table.string("name").notNullable();
        table.integer("required_level").unsigned().notNullable();
        table.string("description", 2000).notNullable();
        table.boolean("is_active").notNullable().defaultTo(true);
        table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
        table.timestamp("updated_at")
            .notNullable()
            .defaultTo(knex.raw("CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"));
    });
}

export async function down(knex) {
    await knex.schema.dropTableIfExists("dungeons");
}
