const express = require('express');
const authenticate = require('../middleware/authMiddleware');
const { validate, schemas } = require('../middleware/validateMiddleware');
const { addReview } = require('../controllers/reviewController');

const router = express.Router();

router.post('/', authenticate, validate(schemas.review), addReview);

module.exports = router;
