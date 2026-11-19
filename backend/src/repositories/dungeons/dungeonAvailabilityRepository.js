// Fonction désactivant un donjon s'il n'a pas de monstre associé.
export const deactivateDungeonsWithoutAvailableMonsters = async (connection, dungeonIds) => {

    const uniqueDungeonIds = [...new Set(dungeonIds)];

    if (uniqueDungeonIds.length === 0) {
        return 0;
    }

    const placeholders = uniqueDungeonIds.map(() => "?").join(", ");

    await connection.query(
        `SELECT id
         FROM dungeons
         WHERE id IN (${placeholders})
         ORDER BY id
         FOR UPDATE`,
        uniqueDungeonIds
    );

    const [result] = await connection.query(
        `UPDATE dungeons
         SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP
         WHERE id IN (${placeholders})
           AND is_active = TRUE
           AND NOT EXISTS (
               SELECT 1
               FROM dungeon_monsters
               INNER JOIN monsters ON monsters.id = dungeon_monsters.monster_id
               WHERE dungeon_monsters.dungeon_id = dungeons.id
                 AND monsters.is_available = TRUE
           )`,
        uniqueDungeonIds
    );

    return result.affectedRows;
};
