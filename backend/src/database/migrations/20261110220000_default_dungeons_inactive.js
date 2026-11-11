export async function up(knex) {
    await knex.schema.alterTable("dungeons", (table) => {
        table.boolean("is_active").notNullable().defaultTo(false).alter();
    });
}

export async function down(knex) {
    await knex.schema.alterTable("dungeons", (table) => {
        table.boolean("is_active").notNullable().defaultTo(true).alter();
    });
}
