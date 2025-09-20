const Booking = require('../models/Booking');
const Resource = require('../models/Resource');

class BookingController {
    static async create(req, res) {
        try {
            const {resourceId, startTime, endTime} = req.body;
            const userID = req.user.userId;
            const exists = await Resource.getById(resourceId)
            if(!exists) {
                return res.status(404).json({error: 'Ресурс не найден'});
            }
            if (!resourceId || !startTime || !endTime) {
                return res.status(400).json({error: 'Необходимо указать resourceId, startTime и endTime'});
            }
            const available = await Booking.checkAvialable(resourceId, startTime, endTime);
            if (!available) {
                await Booking.sendNotification(
                    `Попытка повторного бронирования (ID ресурса: ${resourceId})`, userID
                );
                throw new Error('Ресурс уже занят в это время');
            }
            const booking = await Booking.create({
                resourceId,
                userId: req.user.userId,
                startTime,
                endTime
            });
            await Booking.sendNotification(
                `Новое бронирование (ID ресурса: ${resourceId})`, userID
            );
            res.status(201).json(booking);
        } catch (err) {
            res.status(400).json({error: err.message});
        }
    }

    static async getPersonal(req, res) {
        try {
            const bookings = await Booking.getUserBookings(req.user.userId);
            res.json(bookings);
        } catch (err) {
            res.status(500).json({error: 'Ошибка при получении бронирований'});
        }
    }

    static async getAll(req, res) {
        try {
            const bookings = await Booking.getAll();
            res.json(bookings);
        } catch (err) {
            console.error('Ошибка при получении бронирований:', err);
            res.status(500).json({
                error: 'Ошибка на сервере'
            });
        }
    }

    static async cancel(req, res) {
        try {
            const deleted = await Booking.delete(req.params.id, req.user.userId);
            if (!deleted) {
                return res.status(404).json({error: 'Бронирование не найдено или вы пытаетесь удалить чужое'});
            }
            res.json({success: true});
        } catch (err) {
            res.status(500).json({error: 'Ошибка на сервере'});
        }
    }
}

module.exports = BookingController;