export default (req, res, next) => {
    
    if (String(req.user.userId) !== String(req.params.id)) {
        return res.status(403).json({ error: "Accès interdit" });
    }

    next();
};
