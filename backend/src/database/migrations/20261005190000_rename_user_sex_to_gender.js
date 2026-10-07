export async function up(knex) {
    await knex.schema.alterTable("users", (table) => {
        table.renameColumn("sex", "gender");
    });
}

export async function down(knex) {
    await knex.schema.alterTable("users", (table) => {
        table.renameColumn("gender", "sex");
    });
}
