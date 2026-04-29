const db = require("../config/db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

// GET /users
exports.getAllUsers = async () => {

    const [allUser] = await db.query("SELECT * FROM users")

    return allUser;
};

// GET /users/:id
exports.getUserByID = async (UserId) => {

    const [userById] = await db.query("SELECT * FROM users WHERE id = ?", [UserId]);
    
    if (userById.length === 0) {
        throw new Error("User not found"); // logique métier
    }

    return userById[0];
};

// POST /users
exports.createUser = async (UserData) => {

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

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const [newUser] = await db.query(
                        `INSERT INTO users (lastname, firstname, email, password, age, story, sex, weapon, class)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`, 
                        [lastname, firstname, email, hashedPassword , age, story, sex, weapon, class_user]
                    );
    return newUser;
}

// POST /login
exports.loginUser = async (LoginData) => {

    const { 
        email, 
        password 
    } = LoginData;

    const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    const userByEmail = rows[0];

    if (!userByEmail){
        throw new Error("User not found associate with this email"); // logique métier
    }

    const isMatchPassword = await bcrypt.compare(password, userByEmail.password);

    if (!isMatchPassword) {
        throw new Error("Mot de passe incorrect");
    }

    // Création du token JWT
    const token = jwt.sign(
        { userId: userByEmail.id, email: userByEmail.email },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    return token;
}

// PUT /users/:id
exports.updateUser = async (UserId, UserData) => {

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

    const [updatedUser] = await db.query("SELECT * FROM users WHERE id = ?", [UserId]);
    
    if (updatedUser.length === 0) {
        throw new Error("User not found"); // logique métier
    }

    if (UserData.password) {
        const saltRounds = 10;
        UserData.password = await bcrypt.hash(UserData.password, saltRounds);
    }

    // Mettre à jour l'utilisateur
    await db.query(
        `UPDATE users
         SET lastname = ?, firstname = ?, email = ?, password = ?, age = ?, story = ?, sex = ?, weapon = ?, class = ?
         WHERE id = ?`,
        [lastname, firstname, email, UserData.password, age, story, sex, weapon, class_user, UserId]
    );

    const [updatedRows] = await db.query("SELECT * FROM users WHERE id = ?", [UserId]);

    return updatedRows;

}

//DELETE /users/:id
exports.deleteUser = async (UserId) => {

    const [deleteUserById] = await db.query("DELETE FROM users WHERE id = ?", [UserId]);

    if (deleteUserById.affectedRows == 0) {
        throw new Error("User not found");
    }

    return deleteUserById;

} 