const User = require('../models/User');
const Stock = require('../models/Stock');
const Transaction = require('../models/Transaction');

// Get all users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete a user
exports.deleteUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: 'User deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get all stocks (admin view)
exports.getAllStocksAdmin = async (req, res) => {
    try {
        const stocks = await Stock.find({});
        res.json(stocks);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

// Add a new stock
exports.addStock = async (req, res) => {
    try {
        const { symbol, name, price } = req.body;
        const existing = await Stock.findOne({ symbol: symbol.toUpperCase() });
        if (existing) return res.status(400).json({ message: 'Stock already exists' });
        const stock = new Stock({
            symbol: symbol.toUpperCase(),
            name,
            price,
            previousClose: price,
            change: 0,
            changePercent: 0,
            sector: 'Uncategorized'
        });
        await stock.save();
        res.status(201).json(stock);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete a stock
exports.deleteStock = async (req, res) => {
    try {
        await Stock.findByIdAndDelete(req.params.id);
        res.json({ message: 'Stock deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get all transactions
exports.getAllTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({}).populate('user', 'email').populate('stock', 'symbol name');
        res.json(transactions);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
