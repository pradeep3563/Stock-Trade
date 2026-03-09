const express = require('express');
const router = express.Router();
const { getAllStocks, getStockBySymbol } = require('../controllers/stockController');

// @route   GET /api/stocks
// @desc    Get list of all stocks
router.get('/', getAllStocks);

// @route   GET /api/stocks/:symbol
// @desc    Get details of a specific stock
router.get('/:symbol', getStockBySymbol);

module.exports = router;
