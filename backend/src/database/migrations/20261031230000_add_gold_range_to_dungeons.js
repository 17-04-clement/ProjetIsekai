export async function up(knex) {
    await knex.schema.alterTable("dungeons", (table) => {
        table.integer("gold_min").unsigned().notNullable().defaultTo(0);
        table.integer("gold_max").unsigned().notNullable().defaultTo(0);
    });
}

export async function down(knex) {
    await knex.schema.alterTable("dungeons", (table) => {
        table.dropColumn("gold_max");
        table.dropColumn("gold_min");
    });
}
