const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/auth');
const UserController = require('../controllers/users');
const {authenticateToken} = require('../middlewares/auth');
const ResourceController = require('../controllers/resourсe');
const BookingController = require('../controllers/Booking');
const NotificationController = require('../controllers/Notifications');
const checkRights = require('../middlewares/Rights');

router.get('/notifications', authenticateToken, NotificationController.get);

router.post('/bookings', authenticateToken, BookingController.create);
router.get('/bookings/my', authenticateToken, BookingController.getPersonal);
router.delete('/bookings/:id', authenticateToken, BookingController.cancel);
router.get('/bookings', authenticateToken, BookingController.getAll);

router.post('/resources', authenticateToken, checkRights.checkRights, ResourceController.create);
router.get('/resources', authenticateToken, ResourceController.get);
router.put('/resources/:id', authenticateToken, checkRights.checkRights, ResourceController.update);
router.delete('/resources/:id', authenticateToken, checkRights.checkRights, ResourceController.delete);

router.post('/register', AuthController.register);
router.post('/login', AuthController.login);
router.put('/users/:id', authenticateToken, checkRights.checkRights, UserController.update);
router.get('/profile', authenticateToken, UserController.getUser);

module.exports = router;