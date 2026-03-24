const express = require('express');
const authenticate = require('../middleware/authMiddleware');
const { validate, schemas } = require('../middleware/validateMiddleware');
const { makePayment } = require('../controllers/paymentController');

const router = express.Router();

router.post('/', authenticate, validate(schemas.payment), makePayment);

module.exports = router;
