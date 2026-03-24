const pool = require('../config/db');

const findOverlappingBooking = async ({ djId, eventDate, startTime, endTime }) => {
  const [rows] = await pool.query(
    `SELECT id FROM bookings
     WHERE dj_id = ?
       AND event_date = ?
       AND status IN ('requested', 'confirmed', 'in_progress')
       AND NOT (end_time <= ? OR start_time >= ?)
     LIMIT 1`,
    [djId, eventDate, startTime, endTime]
  );
  return rows[0] || null;
};

module.exports = { findOverlappingBooking };
