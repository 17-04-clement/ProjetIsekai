import { getBaseHealthForClass } from "../../utils/characterStats.js";

export async function up(knex) {
    await knex.schema.alterTable("user_game_progress", (table) => {
        table.integer("max_health").unsigned().notNullable().defaultTo(100);
        table.integer("attack").unsigned().notNullable().defaultTo(10);
        table.integer("defense").unsigned().notNullable().defaultTo(5);
    });

    const users = await knex("user_game_progress")
        .join("users", "users.id", "user_game_progress.user_id")
        .select("user_game_progress.user_id", "users.class");

    for (const user of users) {
        await knex("user_game_progress")
            .where({ user_id: user.user_id })
            .update({ max_health: getBaseHealthForClass(user.class) });
    }
}

export async function down(knex) {
    await knex.schema.alterTable("user_game_progress", (table) => {
        table.dropColumn("defense");
        table.dropColumn("attack");
        table.dropColumn("max_health");
    });
}
