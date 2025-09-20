function checkRights(req, res, next) {
    if (req.user.rights !== 'admin') {
        return res.status(403).json({ error: 'Требуются права администратора' });
    }
    next();
}
module.exports = {
    checkRights
};