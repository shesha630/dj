const pool = require('../config/db');
const { findOverlappingBooking } = require('../services/bookingService');

const createBooking = async (req, res, next) => {
  try {
    const customerId = req.user.id;
    const { djId, eventType, eventDate, startTime, endTime, venue, notes } = req.body;

    if (startTime >= endTime) {
      return res.status(400).json({ message: 'Start time must be before end time' });
    }

    const overlap = await findOverlappingBooking({ djId, eventDate, startTime, endTime });
    if (overlap) return res.status(409).json({ message: 'Booking conflict: DJ already booked in that slot' });

    const [result] = await pool.query(
      `INSERT INTO bookings (customer_id, dj_id, event_type, event_date, start_time, end_time, venue, notes, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'requested')`,
      [customerId, djId, eventType, eventDate, startTime, endTime, venue, notes || '']
    );

    res.status(201).json({ message: 'Booking created', bookingId: result.insertId });
  } catch (error) {
    next(error);
  }
};

const listMyBookings = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT b.*, d.stage_name FROM bookings b
       JOIN djs d ON d.id = b.dj_id
       WHERE b.customer_id = ?
       ORDER BY b.event_date DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

module.exports = { createBooking, listMyBookings };
