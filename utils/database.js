const pool = require('../config/db');
const bcrypt = require("bcrypt");

async function initDatabase() {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            username VARCHAR(50) UNIQUE NOT NULL,
            email VARCHAR(100) UNIQUE NOT NULL,
            password VARCHAR(100) NOT NULL,
            rights VARCHAR(10) NOT NULL
            )
        `);
        await pool.query(`
            CREATE TABLE IF NOT EXISTS resources (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            type VARCHAR(50) NOT NULL,
            description TEXT,
            created_by INTEGER REFERENCES users(id)
            )
        `);
        await pool.query(`
            CREATE TABLE IF NOT EXISTS bookings (
            id SERIAL PRIMARY KEY,
            resource_id INTEGER REFERENCES resources(id) ON DELETE CASCADE,
            user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
            start_time TIMESTAMP NOT NULL,
            end_time TIMESTAMP NOT NULL,
            created_at TIMESTAMP DEFAULT NOW()
            )
        `);
        await pool.query(`
            CREATE TABLE IF NOT EXISTS notifications (
            id SERIAL PRIMARY KEY,
            user_id INTEGER REFERENCES users(id),
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT NOW()
            )
        `);
        const SuperUserPassword = await bcrypt.hash('12345', 5)
        await pool.query (`
            INSERT INTO users (username, email, password, rights)
            VALUES ($1, $2, $3, $4)
            ON CONFLICT (email) DO NOTHING`,
            ['SuperAdmin', 'super@admin.com', SuperUserPassword, 'admin']
        );
        console.log('Таблицы созданы или существуют');
    } catch (err) {
        console.error('Ошибка при создании таблиц:', err);
    }
}

module.exports = {
    initDatabase
};