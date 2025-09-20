const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const authConfig = require('../config/auth');
const bcrypt = require('bcrypt');

class AuthController {
    static async register(req, res) {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ error: 'Все поля обязательны' });
        }

        try {
            const existance = await pool.query(
                'SELECT * FROM users WHERE username = $1 OR email = $2',
                [username, email]
            );

            if (existance.rows.length > 0) {
                return res.status(400).json({ error: 'Пользователь уже существует' });
            }

            const securePassword = await bcrypt.hash(password, 5);
            const user = await pool.query(
                `INSERT INTO users (username, email, password, rights) 
             VALUES ($1, $2, $3, $4) 
             RETURNING id, username, email, rights`,
                [username, email, securePassword, "user"]
            );

            res.status(201).json({
                success: true,
                user: user.rows[0]
            });

        } catch (err) {
            console.error('Ошибка при регистрации:', err);
            res.status(500).json({
                error: 'Ошибка при регистрации',
                details: err.message
            });
        }
    }

    static async login(req, res) {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ error: 'Имя пользователя и пароль обязательны' });
        }

        try {
            const userSearch = await pool.query(
                'SELECT * FROM users WHERE username = $1',
                [username]
            );

            if (userSearch.rows.length === 0) {
                return res.status(401).json({ error: 'Неверное имя пользователя' });
            }

            const user = userSearch.rows[0];


            const check = await bcrypt.compare(password, user.password);
            if (!check) {
                return res.status(401).json({ error: 'Неверный пароль' });
            }

            const token = jwt.sign(
                { userId: user.id, username: user.username, rights: user.rights },
                authConfig.jwtSecret,
                { expiresIn: authConfig.jwtExpiresIn }
            );

            res.json({
                token,
                user: {
                    id: user.id,
                    username: user.username,
                    email: user.email,
                    rights: user.rights
                }
            });
        } catch (error) {
            console.error('Ошибка авторизации:', error);
            res.status(500).json({ error: 'Ошибка авторизации' });
        }
    }
}

module.exports = AuthController;