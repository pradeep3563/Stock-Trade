const express = require('express');
const router = express.Router();
const { getAllUsers, deleteUser, getAllStocksAdmin, addStock, deleteStock, getAllTransactions } = require('../controllers/adminController');

// User management
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);

// Stock management
router.get('/stocks', getAllStocksAdmin);
router.post('/stocks', addStock);
router.delete('/stocks/:id', deleteStock);

// Transaction management
router.get('/transactions', getAllTransactions);

module.exports = router;
