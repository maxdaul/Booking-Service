const pool = require('../config/db');

class User {
    static async find(id) {
        const {rows} = await pool.query(
            'SELECT id, username, email, rights FROM users WHERE id = $1',
            [id]
        );
        return rows[0];
    }

    static async getById(id) {
        const { rows } = await pool.query(
            `SELECT id, username, email, rights FROM users WHERE id = $1`,
            [id]
        );
        return rows[0];
    }

    static async update(id, { rights }) {
        const { rows } = await pool.query(
            `UPDATE users
       SET rights = $1
       WHERE id = $2
       RETURNING id, username, email, rights`,
            [rights, id]
        );
        return rows[0];
    }

}

module.exports = User;