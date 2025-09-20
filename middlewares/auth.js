const jwt = require('jsonwebtoken');
const authConfig = require('../config/auth');

function authenticateToken(req, res, next) {
    const head = req.headers['authorization'];
    const token = head && head.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Токен отсутствует' });
    }

    jwt.verify(token, authConfig.jwtSecret, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Недействительный токен' });
        }
        req.user = user;
        next();
    });
}

module.exports = {
    authenticateToken
};