const pool = require('../config/db');

class Booking {
    static async create({resourceId, userId, startTime, endTime}) {

        const {rows} = await pool.query(
            `INSERT INTO bookings (resource_id, user_id, start_time, end_time)
             VALUES ($1, $2, $3, $4)
             RETURNING id, resource_id, start_time, end_time`,
            [resourceId, userId, startTime, endTime]
        );
        return rows[0];
    }

    static async checkAvialable(resourceId, startTime, endTime) {
        const {rows} = await pool.query(
            `SELECT *
             FROM bookings
             WHERE resource_id = $1
               AND (
                 (start_time < $3 AND end_time > $2) OR
                 (start_time >= $2 AND start_time < $3) OR
                 (end_time > $2 AND end_time <= $3)
                 )`,
            [resourceId, startTime, endTime]
        );
        return rows.length === 0;
    }

    static async getUserBookings(userId) {
        const {rows} = await pool.query(
            `SELECT bookings.*, resources.name as resource_name
             FROM bookings
                      JOIN resources ON bookings.resource_id = resources.id
             WHERE bookings.user_id = $1`,
            [userId]
        );
        return rows;
    }

    static async getAll() {
        const {rows} = await pool.query(`
            SELECT bookings.id,
                   bookings.start_time,
                   bookings.end_time,
                   resources.id   as resource_id,
                   resources.name as resource_name,
                   resources.type as resource_type,
                   users.id       as user_id,
                   users.username as user_name
            FROM bookings
                     JOIN resources ON bookings.resource_id = resources.id
                     JOIN users ON bookings.user_id = users.id
            ORDER BY bookings.start_time DESC
        `);
        return rows;
    }

    static async delete(bookingId, userId) {
        const {rowCount} = await pool.query(
            'DELETE FROM bookings WHERE id = $1 AND user_id = $2',
            [bookingId, userId]
        );
        return rowCount > 0;
    }

    static async sendNotification(message, creatorId) {
        await pool.query(
            'INSERT INTO notifications (user_id, message) VALUES ($1, $2)',
            [creatorId, message]
        );
    }
}

module.exports = Booking;