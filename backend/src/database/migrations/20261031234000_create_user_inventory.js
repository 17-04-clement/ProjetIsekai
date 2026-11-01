export async function up(knex) {
    await knex.schema.alterTable("user_game_progress", (table) => {
        table.dropColumn("inventory");
    });

    await knex.schema.createTable("user_inventory", (table) => {
        table.integer("user_id").unsigned().notNullable();
        table.integer("loot_id").unsigned().notNullable();
        table.integer("quantity").unsigned().notNullable().defaultTo(1);

        table.primary(["user_id", "loot_id"]);
        table.foreign("user_id").references("users.id").onDelete("CASCADE");
        table.foreign("loot_id").references("loots.id").onDelete("CASCADE");
        table.index("loot_id");
    });
}

export async function down(knex) {
    await knex.schema.dropTableIfExists("user_inventory");

    await knex.schema.alterTable("user_game_progress", (table) => {
        table.json("inventory").nullable();
    });
}
