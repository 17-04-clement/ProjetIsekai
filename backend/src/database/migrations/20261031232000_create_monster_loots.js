// Exécute les modifications de la base de données (création de tables, ajout de colonnes, modifications de structure, etc.).
export async function up(knex) {

    await knex.schema.createTable("monster_loots", (table) => {

        table.integer("monster_id").unsigned().notNullable();
        table.integer("loot_id").unsigned().notNullable();
        table.decimal("drop_chance", 5, 2).unsigned().notNullable().defaultTo(100);
        table.integer("quantity_min").unsigned().notNullable().defaultTo(1);
        table.integer("quantity_max").unsigned().notNullable().defaultTo(1);

        table.primary(["monster_id", "loot_id"]);

        table.foreign("monster_id").references("monsters.id").onDelete("CASCADE");
        table.foreign("loot_id").references("items.id").onDelete("CASCADE");

        table.index("loot_id");
    });
};

// Annule les modifications effectuées par la fonction up afin de revenir à l'état précédent de la base de données.
export async function down(knex) {
    await knex.schema.dropTableIfExists("monster_loots");
};
