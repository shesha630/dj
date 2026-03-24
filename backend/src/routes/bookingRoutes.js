const express = require('express');
const authenticate = require('../middleware/authMiddleware');
const { validate, schemas } = require('../middleware/validateMiddleware');
const { createBooking, listMyBookings } = require('../controllers/bookingController');

const router = express.Router();

router.post('/', authenticate, validate(schemas.booking), createBooking);
router.get('/my', authenticate, listMyBookings);

module.exports = router;
