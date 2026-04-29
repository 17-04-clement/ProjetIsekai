const db = require("../config/db");
const bcrypt = require("bcrypt");

// GET /me
exports.getProfileById = async (UserId) => {

    const [rows] = await db.query("SELECT * FROM users WHERE id = ?", [UserId]);

    if (!rows[0]) {
        throw new Error("User not found"); // logique métier
    }

    return rows[0];
};

// PUT /me/update
exports.updateProfile = async (UserId, UserData) => {

    const {
        lastname,
        firstname,
        email,
        password,
        age,
        story,
        sex,
        weapon,
        class_user
    } = UserData;

    if (UserData.password) {
        const saltRounds = 10;
        UserData.password = await bcrypt.hash(UserData.password, saltRounds);
    }

    // Mettre à jour le profile de l'utilisateur connecté
    await db.query(
        `UPDATE users
         SET lastname = ?, firstname = ?, email = ?, password = ?, age = ?, story = ?, sex = ?, weapon = ?, class = ?
         WHERE id = ?`,
        [lastname, firstname, email, UserData.password, age, story, sex, weapon, class_user, UserId]
    );

    const [updatedRows] = await db.query("SELECT * FROM users WHERE id = ?", [UserId]);

    return updatedRows;

}

// DELETE /me/delete
exports.deleteProfile = async (UserId, PasswordUser) => {

    // 1. récupérer le user en base
    const [rows] = await db.query("SELECT * FROM users WHERE id= ?", [UserId]);

    if (!rows[0]) {
        throw new Error("User not found"); // logique métier
    }

    // 2. vérifier le mot de passe
    const isValid = await bcrypt.compare(PasswordUser, rows[0].password);

    if (!isValid) {
        throw new Error("Incorrect password"); // logique métier
    }

    // 3. supprimer le compte
    const [deleteUser] = await db.query("DELETE FROM users WHERE id = ?", [UserId]);

    return deleteUser;
}