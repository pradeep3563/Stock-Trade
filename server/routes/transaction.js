const express = require('express');
const router = express.Router();
const { buyStock, sellStock } = require('../controllers/transactionController');

// @route   POST /api/trade/buy
router.post('/buy', buyStock);

// @route   POST /api/trade/sell
router.post('/sell', sellStock);

module.exports = router;
