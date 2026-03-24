const express = require('express');
const { searchDjs, getDjById } = require('../controllers/djController');

const router = express.Router();

router.get('/', searchDjs);
router.get('/:id', getDjById);

module.exports = router;
