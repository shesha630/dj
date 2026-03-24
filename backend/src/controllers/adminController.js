const pool = require('../config/db');

const getDashboard = async (req, res, next) => {
  try {
    const [[stats]] = await pool.query(
      `SELECT
          (SELECT COUNT(*) FROM users) AS users,
          (SELECT COUNT(*) FROM djs) AS djs,
          (SELECT COUNT(*) FROM bookings) AS bookings,
          (SELECT COUNT(*) FROM reviews) AS reviews`
    );
    res.json(stats);
  } catch (error) {
    next(error);
  }
};

const updateBookingStatus = async (req, res, next) => {
  try {
    const { bookingId } = req.params;
    const { status } = req.body;
    const allowed = ['requested', 'confirmed', 'in_progress', 'completed', 'cancelled'];
    if (!allowed.includes(status)) return res.status(400).json({ message: 'Invalid status' });

    const [result] = await pool.query('UPDATE bookings SET status = ? WHERE id = ?', [status, bookingId]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Booking not found' });

    res.json({ message: 'Booking status updated' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboard, updateBookingStatus };
