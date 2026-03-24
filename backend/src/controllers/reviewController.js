const pool = require('../config/db');

const addReview = async (req, res, next) => {
  try {
    const customerId = req.user.id;
    const { bookingId, djId, rating, comment } = req.body;

    const [bookings] = await pool.query(
      `SELECT id, status FROM bookings
       WHERE id = ? AND customer_id = ? AND dj_id = ?`,
      [bookingId, customerId, djId]
    );
    if (!bookings.length) return res.status(404).json({ message: 'Eligible booking not found' });
    if (bookings[0].status !== 'completed') return res.status(400).json({ message: 'Review allowed only after completed booking' });

    const [existing] = await pool.query('SELECT id FROM reviews WHERE booking_id = ?', [bookingId]);
    if (existing.length) return res.status(409).json({ message: 'Duplicate review not allowed' });

    await pool.query(
      'INSERT INTO reviews (booking_id, customer_id, dj_id, rating, comment, moderation_status) VALUES (?, ?, ?, ?, ?, ?)',
      [bookingId, customerId, djId, rating, comment, 'approved']
    );

    res.status(201).json({ message: 'Review submitted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { addReview };
