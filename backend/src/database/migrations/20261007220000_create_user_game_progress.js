import { getBaseHealthForClass, getBaseAttackForClass, getBaseDefenseForClass, getExperienceNextLevel } from "../../utils/characterStats.js";

export async function up(knex) {

    await knex.schema.createTable("user_game_progress", (table) => {
        table.integer("user_id").unsigned().notNullable().primary();
        table.foreign("user_id").references("users.id").onDelete("CASCADE");
        table.integer("level").unsigned().notNullable().defaultTo(1);
        table.integer("experience").unsigned().notNullable().defaultTo(0);
        table.integer("experiences_next_level").unsigned().notNullable().defaultTo(250);
        table.integer("gold").unsigned().notNullable().defaultTo(0);
        table.integer("health").unsigned().notNullable().defaultTo(100);
        table.integer("max_health").unsigned().notNullable().defaultTo(100);
        table.integer("attack").unsigned().notNullable().defaultTo(10);
        table.integer("defense").unsigned().notNullable().defaultTo(10);
        table.boolean("intro_seen").notNullable().defaultTo(false);
    });

    await knex.raw("INSERT INTO user_game_progress (user_id) SELECT id FROM users");

    const users = await knex("user_game_progress").join("users", "users.id", "user_game_progress.user_id").select("user_game_progress.user_id", "users.class");

    for (const user of users) {
        await knex("user_game_progress")
            .where({ user_id: user.user_id })
            .update({
                health: getBaseHealthForClass(user.class),
                max_health: getBaseHealthForClass(user.class),
                attack: getBaseAttackForClass(user.class),
                defense: getBaseDefenseForClass(user.class),
                experiences_next_level: getExperienceNextLevel(1)
            });
    }
};

export async function down(knex) {
    await knex.schema.dropTableIfExists("user_game_progress");
};
