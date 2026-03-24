const pool = require('../config/db');
const { processPaymentSimulation } = require('../services/paymentService');

const makePayment = async (req, res, next) => {
  try {
    const { bookingId, amount, paymentType, simulateFailure } = req.body;

    const [bookings] = await pool.query('SELECT id, customer_id, status FROM bookings WHERE id = ?', [bookingId]);
    if (!bookings.length) return res.status(404).json({ message: 'Booking not found' });
    if (bookings[0].customer_id !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    const result = processPaymentSimulation({ amount, paymentType, simulateFailure });

    await pool.query(
      `INSERT INTO payments (booking_id, amount, payment_type, payment_status, transaction_id, failure_reason)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [bookingId, amount, paymentType, result.status, result.transactionId || null, result.reason]
    );

    res.status(result.success ? 200 : 402).json(result);
  } catch (error) {
    next(error);
  }
};

module.exports = { makePayment };
