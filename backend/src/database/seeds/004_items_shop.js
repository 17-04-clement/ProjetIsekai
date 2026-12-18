// Slugs des objets à rendre disponibles dans le magasin.
const gameShopItems = [
    { item_slug: "potion_100xp", is_available: true },
    { item_slug: "potion_500xp", is_available: true },
    { item_slug: "potion_1000xp", is_available: true }
];

// Ajoute les potions au magasin avec leur prix de vente défini dans le catalogue.
export async function seed(knex) {

    const itemSlugs = gameShopItems.map(({ item_slug }) => item_slug);

    const items = await knex("items").select("id", "slug", "sell_price").whereIn("slug", itemSlugs);

    const itemsBySlug = new Map(items.map((item) => [item.slug, item]));

    const missingItems = itemSlugs.filter((slug) => !itemsBySlug.has(slug));

    if (missingItems.length > 0) {
        throw new Error(`Impossible d'ajouter les objets au magasin. Objets manquants : ${missingItems.join(", ")}.`);
    }

    const shopItems = gameShopItems.map(({ item_slug, is_available }) => {

        const item = itemsBySlug.get(item_slug);

        return {
            item_id: item.id,
            price: item.sell_price,
            is_available
        };
    });

    await knex("game_shop_inventory")
        .insert(shopItems)
        .onConflict("item_id")
        .merge(["price", "is_available"]);
};
