const express = require('express');
const router = express.Router();
const { getPortfolio } = require('../controllers/portfolioController');

// @route   GET /api/portfolio
// @desc    Get user's portfolio (holdings and balance)
router.get('/', getPortfolio);

module.exports = router;
