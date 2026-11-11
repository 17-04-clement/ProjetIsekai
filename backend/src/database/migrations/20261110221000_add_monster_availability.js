export async function up(knex) {
    await knex.schema.alterTable("monsters", (table) => {
        table.boolean("is_available").notNullable().defaultTo(false);
    });

    await knex.raw(`
        UPDATE monsters
        SET is_available = TRUE
        WHERE EXISTS (
            SELECT 1
            FROM monster_loots
            WHERE monster_loots.monster_id = monsters.id
        )
    `);
}

export async function down(knex) {
    await knex.schema.alterTable("monsters", (table) => {
        table.dropColumn("is_available");
    });
}
