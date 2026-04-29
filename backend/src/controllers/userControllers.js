const userService = require("../services/userServices");

// GET /users
exports.getAllUsers = async (req, res) => {
    try {

        const users = await userService.getAllUsers();

        res.json(users);

    } catch (err) {
        res.status(500).json(err);
    }
};

// GET /users/:id
exports.getUserByID = async (req, res) => {
    try{

        const id = req.params.id;
        const users = await userService.getUserByID(id);

        res.json(users);

    } catch(err) {
        res.status(500).json({ error: err.message });
    }
};

// POST /users
exports.createUser = async (req, res) => {
    try {

        const userData = req.body;
        const newUser = await userService.createUser(userData);

        res.status(201).json({ message: "Utilisateur créé avec succès" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// PUT /users/:id
exports.updateUser = async (req, res) => {
    try {

        const id = req.params.id;
        const userData = req.body;
        const updatedUser = await userService.updateUser(id, userData);

        res.json({ message: "Utilisateur mis à jour avec succès"});

    } catch(err){
        res.status(500).json({ error: err.message });
    }
};

// POST /login
exports.loginUser = async (req, res) => {
    try {
        
        const loginData = req.body;
        const token = await userService.loginUser(loginData);

        res.json({ message: "Connexion réussie", token });
        
        
    } catch (err) {
        // gestion propre des erreurs métier
        if (
            err.message.includes("User not found") ||
            err.message.includes("Mot de passe incorrect")
        ) {
            return res.status(401).json({
                error: "Invalid credentials"
            });
        }

        // erreur serveur inattendue
        return res.status(500).json({
            error: err.message
        });
    }
}

//DELETE /users/:id
exports.deleteUser = async (req, res) => {
    try {

        const id = req.params.id;
        const deleteUserById = await userService.deleteUser(id);
        
        res.json({ message: "Utilisateur supprimé !"});

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
