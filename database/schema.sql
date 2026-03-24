CREATE DATABASE IF NOT EXISTS dj_booking;
USE dj_booking;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('customer', 'dj', 'admin') NOT NULL DEFAULT 'customer',
  is_verified TINYINT(1) NOT NULL DEFAULT 0,
  otp_code VARCHAR(10) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE djs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  stage_name VARCHAR(120) NOT NULL,
  location VARCHAR(120) NOT NULL,
  approved TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_djs_user FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE dj_profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dj_id INT NOT NULL UNIQUE,
  bio TEXT,
  genres VARCHAR(255) NOT NULL,
  experience_years INT NOT NULL DEFAULT 0,
  base_price DECIMAL(10,2) NOT NULL,
  premium_price DECIMAL(10,2) NOT NULL,
  media_urls TEXT,
  availability_notes VARCHAR(255),
  CONSTRAINT fk_profile_dj FOREIGN KEY (dj_id) REFERENCES djs(id)
);

CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  dj_id INT NOT NULL,
  event_type ENUM('wedding', 'party', 'corporate') NOT NULL,
  event_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  venue VARCHAR(200) NOT NULL,
  notes VARCHAR(500),
  status ENUM('requested', 'confirmed', 'in_progress', 'completed', 'cancelled') NOT NULL DEFAULT 'requested',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_booking_time CHECK (start_time < end_time),
  CONSTRAINT fk_booking_customer FOREIGN KEY (customer_id) REFERENCES users(id),
  CONSTRAINT fk_booking_dj FOREIGN KEY (dj_id) REFERENCES djs(id)
);

CREATE TABLE booking_status (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  status ENUM('requested', 'confirmed', 'in_progress', 'completed', 'cancelled') NOT NULL,
  changed_by INT NOT NULL,
  changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  remarks VARCHAR(255),
  CONSTRAINT fk_status_booking FOREIGN KEY (booking_id) REFERENCES bookings(id),
  CONSTRAINT fk_status_user FOREIGN KEY (changed_by) REFERENCES users(id)
);

CREATE TABLE payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  payment_type ENUM('advance', 'full') NOT NULL,
  payment_status ENUM('failed', 'partially_paid', 'paid') NOT NULL,
  transaction_id VARCHAR(80),
  failure_reason VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_payment_booking FOREIGN KEY (booking_id) REFERENCES bookings(id)
);

CREATE TABLE reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL UNIQUE,
  customer_id INT NOT NULL,
  dj_id INT NOT NULL,
  rating INT NOT NULL,
  comment VARCHAR(500) NOT NULL,
  moderation_status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_rating CHECK (rating BETWEEN 1 AND 5),
  CONSTRAINT fk_review_booking FOREIGN KEY (booking_id) REFERENCES bookings(id),
  CONSTRAINT fk_review_customer FOREIGN KEY (customer_id) REFERENCES users(id),
  CONSTRAINT fk_review_dj FOREIGN KEY (dj_id) REFERENCES djs(id)
);

CREATE TABLE availability_slots (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dj_id INT NOT NULL,
  available_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_available TINYINT(1) NOT NULL DEFAULT 1,
  CONSTRAINT chk_slot_time CHECK (start_time < end_time),
  CONSTRAINT fk_slot_dj FOREIGN KEY (dj_id) REFERENCES djs(id)
);

INSERT INTO users (name, email, password_hash, role, is_verified) VALUES
('Admin One', 'admin@beatbook.com', '$2a$10$dummyhashadmin', 'admin', 1),
('Aarav Sharma', 'aarav@gmail.com', '$2a$10$dummyhashcust', 'customer', 1),
('DJ Rex User', 'djrex@gmail.com', '$2a$10$dummyhashdj1', 'dj', 1),
('DJ Nova User', 'djnova@gmail.com', '$2a$10$dummyhashdj2', 'dj', 1);

INSERT INTO djs (user_id, stage_name, location, approved) VALUES
(3, 'DJ Rex', 'Delhi', 1),
(4, 'DJ Nova', 'Mumbai', 1);

INSERT INTO dj_profiles (dj_id, bio, genres, experience_years, base_price, premium_price, media_urls, availability_notes) VALUES
(1, 'Wedding and club specialist with high-energy sets', 'EDM,Bollywood', 7, 25000, 45000, 'https://images.unsplash.com/photo-1571266028243-d220c9f3f6eb', 'Open for weekend night events'),
(2, 'Corporate and private event performer', 'Hip-hop,Bollywood', 5, 20000, 38000, 'https://images.unsplash.com/photo-1516280440614-37939bbacd81', 'Weekday evening slots preferred');

INSERT INTO bookings (customer_id, dj_id, event_type, event_date, start_time, end_time, venue, notes, status) VALUES
(2, 1, 'party', '2026-04-10', '18:00:00', '22:00:00', 'Noida Club', 'Birthday event', 'confirmed'),
(2, 2, 'corporate', '2026-05-15', '19:00:00', '21:00:00', 'BKC Hall', 'Annual gala', 'requested');

INSERT INTO payments (booking_id, amount, payment_type, payment_status, transaction_id, failure_reason) VALUES
(1, 10000, 'advance', 'partially_paid', 'TXN-1001', NULL),
(2, 0, 'advance', 'failed', NULL, 'Gateway timeout');

INSERT INTO reviews (booking_id, customer_id, dj_id, rating, comment, moderation_status) VALUES
(1, 2, 1, 5, 'Amazing experience and punctual performance', 'approved');

INSERT INTO availability_slots (dj_id, available_date, start_time, end_time, is_available) VALUES
(1, '2026-04-11', '17:00:00', '22:00:00', 1),
(2, '2026-05-16', '18:00:00', '23:00:00', 1);
