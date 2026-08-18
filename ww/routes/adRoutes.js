const express = require('express');
const { getAdById } = require('../controllers/adController');
const { trackAdView } = require('../../middleware/viewCounter');

const router = express.Router();
router.get('/:id', trackAdView, getAdById);

module.exports = router;