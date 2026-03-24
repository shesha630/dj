const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length) return res.status(409).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const otpCode = '123456';

    await pool.query(
      'INSERT INTO users (name, email, password_hash, role, is_verified, otp_code) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, hashed, role || 'customer', 0, otpCode]
    );

    res.status(201).json({ message: 'Registered. Verify OTP/email to activate account.', otpCode });
  } catch (error) {
    next(error);
  }
};

const verifyOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    const [users] = await pool.query('SELECT id, otp_code FROM users WHERE email = ?', [email]);
    if (!users.length) return res.status(404).json({ message: 'User not found' });
    if (users[0].otp_code !== otp) return res.status(400).json({ message: 'Invalid OTP' });

    await pool.query('UPDATE users SET is_verified = 1, otp_code = NULL WHERE id = ?', [users[0].id]);
    res.json({ message: 'Account verified' });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const [rows] = await pool.query('SELECT id, name, email, role, password_hash, is_verified FROM users WHERE email = ?', [email]);
    const user = rows[0];
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    if (!user.is_verified) return res.status(403).json({ message: 'Account not verified' });

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    next(error);
  }
};

const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const tempOtp = '999999';
    const [result] = await pool.query('UPDATE users SET otp_code = ? WHERE email = ?', [tempOtp, email]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Email not found' });
    res.json({ message: 'Password reset OTP sent', otpCode: tempOtp });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, verifyOtp, login, forgotPassword };
