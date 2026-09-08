import bcrypt from "bcrypt";

export async function up(knex) {
    const [users] = await knex.raw(
        "SELECT id, password FROM users WHERE password IS NOT NULL AND password NOT LIKE '$2a$%' AND password NOT LIKE '$2b$%' AND password NOT LIKE '$2y$%'"
    );

    for (const user of users) {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        await knex("users")
            .where({ id: user.id })
            .update({ password: hashedPassword });
    }
}

export async function down() {
    throw new Error("La conversion des mots de passe est irréversible");
}