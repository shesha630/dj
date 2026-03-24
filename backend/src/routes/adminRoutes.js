const express = require('express');
const authenticate = require('../middleware/authMiddleware');
const { getDashboard, updateBookingStatus } = require('../controllers/adminController');

const router = express.Router();

router.get('/dashboard', authenticate, getDashboard);
router.patch('/bookings/:bookingId/status', authenticate, updateBookingStatus);

module.exports = router;
