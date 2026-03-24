USE dj_booking;

-- USERS CRUD
INSERT INTO users (name, email, password_hash, role, is_verified) VALUES ('Test User', 'test.user@mail.com', 'hashed', 'customer', 1);
SELECT * FROM users WHERE email = 'test.user@mail.com';
UPDATE users SET name = 'Updated Test User' WHERE email = 'test.user@mail.com';
DELETE FROM users WHERE email = 'test.user@mail.com';

-- DJ CRUD
INSERT INTO djs (user_id, stage_name, location, approved) VALUES (3, 'DJ Temp', 'Pune', 0);
SELECT * FROM djs WHERE stage_name = 'DJ Temp';
UPDATE djs SET approved = 1 WHERE stage_name = 'DJ Temp';
DELETE FROM djs WHERE stage_name = 'DJ Temp';

-- BOOKING CONFLICT CHECK
SELECT b.id, b.dj_id, b.event_date, b.start_time, b.end_time
FROM bookings b
WHERE b.dj_id = 1
  AND b.event_date = '2026-04-10'
  AND b.status IN ('requested', 'confirmed', 'in_progress')
  AND NOT (b.end_time <= '19:00:00' OR b.start_time >= '21:00:00');

-- JOIN: BOOKING SUMMARY
SELECT b.id AS booking_id, u.name AS customer_name, d.stage_name, b.event_date, b.status, p.payment_status
FROM bookings b
JOIN users u ON u.id = b.customer_id
JOIN djs d ON d.id = b.dj_id
LEFT JOIN payments p ON p.booking_id = b.id
ORDER BY b.id;

-- UI vs DB VALIDATION EXAMPLES
-- 1) Search result count match with UI cards
SELECT COUNT(*) AS db_count FROM djs d JOIN dj_profiles dp ON dp.dj_id = d.id WHERE d.location = 'Delhi';

-- 2) Profile page details
SELECT d.stage_name, dp.genres, dp.base_price FROM djs d JOIN dj_profiles dp ON dp.dj_id = d.id WHERE d.id = 1;

-- 3) Review moderation status visible in admin
SELECT id, booking_id, rating, moderation_status FROM reviews ORDER BY created_at DESC;
