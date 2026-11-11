const monsterLootDrops = [
    { monster_slug: "forest_slime", loot_slug: "slime_gel", drop_chance: 80, quantity_min: 1, quantity_max: 2 },
    { monster_slug: "ruins_slime", loot_slug: "slime_gel", drop_chance: 80, quantity_min: 1, quantity_max: 2 },
    { monster_slug: "citadel_slime", loot_slug: "slime_gel", drop_chance: 80, quantity_min: 1, quantity_max: 2 },
    { monster_slug: "abyss_slime", loot_slug: "slime_gel", drop_chance: 80, quantity_min: 1, quantity_max: 2 },
    { monster_slug: "dragon_lair_slime", loot_slug: "slime_gel", drop_chance: 80, quantity_min: 1, quantity_max: 2 },
    { monster_slug: "void_realm_slime", loot_slug: "slime_gel", drop_chance: 80, quantity_min: 1, quantity_max: 2 },
    { monster_slug: "simple_gobelin", loot_slug: "goblin_tooth", drop_chance: 60, quantity_min: 1, quantity_max: 1 },
    { monster_slug: "simple_gobelin", loot_slug: "goblin_loincloth", drop_chance: 40, quantity_min: 1, quantity_max: 1 },
    { monster_slug: "tough_gobelin", loot_slug: "goblin_uncut_gemstone", drop_chance: 50, quantity_min: 1, quantity_max: 1 },
    { monster_slug: "mummy_ruins", loot_slug: "ancient_bandage", drop_chance: 65, quantity_min: 1, quantity_max: 2 },
    { monster_slug: "corrupt_knight", loot_slug: "cursed_armor_fragment", drop_chance: 50, quantity_min: 1, quantity_max: 1 },
    { monster_slug: "electric_jellyfish_abyss", loot_slug: "abyssal_essence", drop_chance: 60, quantity_min: 1, quantity_max: 1 },
    { monster_slug: "dragon_salamender", loot_slug: "dragon_scale", drop_chance: 55, quantity_min: 1, quantity_max: 2 },
    { monster_slug: "void_golem", loot_slug: "void_crystal", drop_chance: 50, quantity_min: 1, quantity_max: 1 }
];

export async function seed(knex) {
    const monsterSlugs = [...new Set(monsterLootDrops.map(({ monster_slug }) => monster_slug))];
    const lootSlugs = [...new Set(monsterLootDrops.map(({ loot_slug }) => loot_slug))];

    const monsters = await knex("monsters")
        .select("id", "slug")
        .whereIn("slug", monsterSlugs);
    const loots = await knex("loots")
        .select("id", "slug")
        .whereIn("slug", lootSlugs);

    const monsterIdsBySlug = new Map(monsters.map(({ id, slug }) => [slug, id]));
    const lootIdsBySlug = new Map(loots.map(({ id, slug }) => [slug, id]));
    const missingMonsters = monsterSlugs.filter((slug) => !monsterIdsBySlug.has(slug));
    const missingLoots = lootSlugs.filter((slug) => !lootIdsBySlug.has(slug));

    if (missingMonsters.length > 0 || missingLoots.length > 0) {
        throw new Error(
            `Impossible de créer les associations monstre-loot. Monstres manquants : ${missingMonsters.join(", ") || "aucun"}. Loots manquants : ${missingLoots.join(", ") || "aucun"}.`
        );
    }

    const associations = monsterLootDrops.map(({
        monster_slug,
        loot_slug,
        ...drop
    }) => ({
        monster_id: monsterIdsBySlug.get(monster_slug),
        loot_id: lootIdsBySlug.get(loot_slug),
        ...drop
    }));

    await knex("monster_loots")
        .insert(associations)
        .onConflict(["monster_id", "loot_id"])
        .merge();

    await knex("monsters")
        .whereIn("id", [...monsterIdsBySlug.values()])
        .update({ is_available: true });
}
