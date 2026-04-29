const profileService = require("../services/profileServices");

// GET /me
exports.getProfile = async (req, res) => {
    try {
        
        const user = await profileService.getProfileById(req.user.userId);

        res.json({ user });

    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

// PUT /me/update
exports.updateProfile = async (req, res) => {
    try {

        const userId = req.user.userId;
        const userData = req.body;
        const updateMe = await profileService.updateProfile(userId, userData);

        res.json({ message: "Profil mis à jour" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// DELETE /me/delete
exports.deleteProfile = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { password } = req.body;
        const deleteMe = await profileService.deleteProfile(userId, password);

        res.json({ message: "Utilisateur supprimé !"});
        
    } catch (err) {
        res.status(500).json({ error: err.message });
    }    
}