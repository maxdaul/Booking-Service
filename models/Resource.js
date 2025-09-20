const pool = require('../config/db');

class Resource {
    static async create({name, type, description, userId}) {
        const {rows} = await pool.query(
            `INSERT INTO resources (name, type, description, created_by)
             VALUES ($1, $2, $3, $4)
             RETURNING id, name, type, description, created_by`,
            [name, type, description, userId]
        );
        return rows[0];
    }

    static async getAll() {
        const {rows} = await pool.query(
            `SELECT resources.*, users.username as creator
             FROM resources
                      JOIN users ON resources.created_by = users.id`
        );
        return rows;
    }

    static async delete(id) {
        const {rowCount} = await pool.query(
            'DELETE FROM resources WHERE id = $1',
            [id]
        );
        return rowCount > 0;
    }

    static async update(id, {name, type, description}) {
        const {rows} = await pool.query(
            `UPDATE resources
             SET name = $1,
                 type = $2,
                 description = $3
             WHERE id = $4
             RETURNING id, name, type, description, created_by`,
            [name, type, description, id]
        );
        return rows[0];
    }

    static async getById(id) {
        const {rows} = await pool.query(
            `SELECT *
             FROM resources
             WHERE id = $1`,
            [id]
        );
        return rows[0];
    }
}

module.exports = Resource;