// Génération des butins d'un monstre.
export const generateMonsterLoots = (loots) => {

    return loots.reduce((droppedLoots, loot) => {

        // Tirage aléatoire entre 0 et 100.
        const dropRoll = Math.random() * 100;

        // Vérification du taux de drop.
        const isDropped = dropRoll < Number(loot.drop_chance);

        if (!isDropped) return droppedLoots;

        // Quantité aléatoire entre le minimum et le maximum.
        const quantity = Math.floor(Math.random() * (loot.quantity_max - loot.quantity_min + 1)) + loot.quantity_min;

        // Ne pas ajouter un butin si la quantité est de 0.
        if (quantity <= 0) return droppedLoots;

        droppedLoots.push({
            loot_id: loot.id,
            loot_slug: loot.slug,
            loot_name: loot.name,
            loot_image_url: loot.image_url,
            quantity
        });

        return droppedLoots;

    }, []);
};
