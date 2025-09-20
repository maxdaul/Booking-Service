const pool = require('../config/db');

class Notification {
    static async findByid(userId) {
        const {rows} = await pool.query(
            'SELECT * FROM notifications WHERE user_id != $1 ORDER BY created_at DESC',
            [userId]
        );
        return rows;
    }
}

module.exports = Notification;