const Notification = require('../models/Notifications');

class NotificationController {
    static async get(req, res) {
        try {
            const notifications = await Notification.findByid(req.user.userId);
            res.json(notifications);
        } catch (err) {
            console.error('Ошибка при получении уведомлений:', err);
            res.status(500).json({error: 'Ошибка при получении уведомлений'});
        }
    }
}

module.exports = NotificationController;