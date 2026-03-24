const express = require('express');
const { register, verifyOtp, login, forgotPassword } = require('../controllers/authController');
const { validate, schemas } = require('../middleware/validateMiddleware');

const router = express.Router();

router.post('/register', validate(schemas.register), register);
router.post('/verify-otp', verifyOtp);
router.post('/login', validate(schemas.login), login);
router.post('/forgot-password', forgotPassword);

module.exports = router;
