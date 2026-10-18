export async function up(knex) {
    await knex.schema.createTable("user_dungeons", (table) => {
        table.integer("user_id").unsigned().notNullable();
        table.string("dungeon_id").notNullable();
        table.integer("runs_count").unsigned().notNullable().defaultTo(0);
        table.boolean("explored").notNullable().defaultTo(false);
        table.timestamp("last_entered_at").nullable();

        table.primary(["user_id", "dungeon_id"]);
        table.foreign("user_id").references("users.id").onDelete("CASCADE");
        table.foreign("dungeon_id").references("dungeons.id").onDelete("CASCADE");
    });
}

export async function down(knex) {
    await knex.schema.dropTableIfExists("user_dungeons");
}
