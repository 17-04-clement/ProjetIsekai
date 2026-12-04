// Constante pour la seed permettant de placer les monstres, cités ci-dessous, dans un donjon.
const dungeonMonsterPlacements = [
    { dungeon_id: "forest", monster_slug: "forest_slime", position: 1 },
    { dungeon_id: "forest", monster_slug: "simple_gobelin", position: 2 },
    { dungeon_id: "forest", monster_slug: "tough_gobelin", position: 3 },
    { dungeon_id: "ruins", monster_slug: "ruins_slime", position: 1 },
    { dungeon_id: "ruins", monster_slug: "simple_gobelin", position: 2 },
    { dungeon_id: "ruins", monster_slug: "mummy_ruins", position: 3 },
    { dungeon_id: "citadel", monster_slug: "citadel_slime", position: 1 },
    { dungeon_id: "citadel", monster_slug: "simple_gobelin", position: 2 },
    { dungeon_id: "citadel", monster_slug: "corrupt_knight", position: 3 },
    { dungeon_id: "abyss", monster_slug: "abyss_slime", position: 1 },
    { dungeon_id: "abyss", monster_slug: "simple_gobelin", position: 2 },
    { dungeon_id: "abyss", monster_slug: "electric_jellyfish_abyss", position: 3 },
    { dungeon_id: "dragon_lair", monster_slug: "dragon_lair_slime", position: 1 },
    { dungeon_id: "dragon_lair", monster_slug: "simple_gobelin", position: 2 },
    { dungeon_id: "dragon_lair", monster_slug: "dragon_salamender", position: 3 },
    { dungeon_id: "void_realm", monster_slug: "void_realm_slime", position: 1 },
    { dungeon_id: "void_realm", monster_slug: "simple_gobelin", position: 2 },
    { dungeon_id: "void_realm", monster_slug: "void_golem", position: 3 }
];

// Fonction qui place les monstres dans le donjon en prenant les données de la constante ci-dessus dans la base de données.
export async function seed(knex) {

    const dungeonIds = [...new Set(dungeonMonsterPlacements.map(({ dungeon_id }) => dungeon_id))];
    const monsterSlugs = [...new Set(dungeonMonsterPlacements.map(({ monster_slug }) => monster_slug))];

    const dungeons = await knex("dungeons").select("id").whereIn("id", dungeonIds);
    const monsters = await knex("monsters").select("id", "slug").whereIn("slug", monsterSlugs);

    const existingDungeonIds = new Set(dungeons.map(({ id }) => id));
    const monsterIdsBySlug = new Map(monsters.map(({ id, slug }) => [slug, id]));

    const missingDungeons = dungeonIds.filter((id) => !existingDungeonIds.has(id));
    const missingMonsters = monsterSlugs.filter((slug) => !monsterIdsBySlug.has(slug));

    if (missingDungeons.length > 0 || missingMonsters.length > 0) {
        throw new Error(`Impossible de créer les associations donjon-monstre. Donjons manquants : ${missingDungeons.join(", ") || "aucun"}. Monstres manquants : ${missingMonsters.join(", ") || "aucun"}.`);
    }

    const associations = dungeonMonsterPlacements.map(({ dungeon_id, monster_slug, position }) => ({
        dungeon_id,
        monster_id: monsterIdsBySlug.get(monster_slug),
        position
    }));

    await knex("dungeon_monsters").insert(associations).onConflict(["dungeon_id", "position"]).merge();
};
