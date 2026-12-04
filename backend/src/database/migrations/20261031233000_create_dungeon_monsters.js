// Exécute les modifications de la base de données (création de tables, ajout de colonnes, modifications de structure, etc.).
export async function up(knex) {

    await knex.schema.createTable("dungeon_monsters", (table) => {

        table.string("dungeon_id").notNullable();
        table.integer("monster_id").unsigned().notNullable();
        table.integer("position").unsigned().notNullable();

        table.primary(["dungeon_id", "position"]);

        table.foreign("dungeon_id").references("dungeons.id").onDelete("CASCADE");
        table.foreign("monster_id").references("monsters.id").onDelete("CASCADE");

        table.index("monster_id");
    });
};

// Annule les modifications effectuées par la fonction up afin de revenir à l'état précédent de la base de données.
export async function down(knex) {
    await knex.schema.dropTableIfExists("dungeon_monsters");
};
