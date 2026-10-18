export async function up(knex) {
    await knex.schema.createTable("user_game_progress", (table) => {
        table.integer("user_id").unsigned().notNullable().primary();
        table.foreign("user_id").references("users.id").onDelete("CASCADE");
        table.integer("level").unsigned().notNullable().defaultTo(1);
        table.integer("experience").unsigned().notNullable().defaultTo(0);
        table.integer("gold").unsigned().notNullable().defaultTo(0);
        table.json("inventory").nullable();
        table.boolean("intro_seen").notNullable().defaultTo(false);
    });

    await knex.raw(
        "INSERT INTO user_game_progress (user_id) SELECT id FROM users"
    );
}

export async function down(knex) {
    await knex.schema.dropTableIfExists("user_game_progress");
}
