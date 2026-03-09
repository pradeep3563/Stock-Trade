const Stock = require('../models/Stock');
const Transaction = require('../models/Transaction');
const Portfolio = require('../models/Portfolio');

// Helper to update portfolio holdings
const updatePortfolio = async (userId, stockId, quantity, price, type) => {
    let portfolio = await Portfolio.findOne({ user: userId });
    if (!portfolio) {
        portfolio = new Portfolio({ user: userId, holdings: [], balance: 100000 }); // start with virtual $100k
    }
    // Find existing holding
    const holdingIndex = portfolio.holdings.findIndex(h => h.stock.toString() === stockId.toString());
    if (type === 'buy') {
        // Ensure sufficient balance
        const cost = price * quantity;
        if (portfolio.balance < cost) throw new Error('Insufficient balance');
        portfolio.balance -= cost;
        if (holdingIndex >= 0) {
            portfolio.holdings[holdingIndex].quantity += quantity;
        } else {
            portfolio.holdings.push({ stock: stockId, quantity });
        }
    } else if (type === 'sell') {
        if (holdingIndex === -1 || portfolio.holdings[holdingIndex].quantity < quantity) {
            throw new Error('Not enough shares to sell');
        }
        const proceeds = price * quantity;
        portfolio.balance += proceeds;
        portfolio.holdings[holdingIndex].quantity -= quantity;
        if (portfolio.holdings[holdingIndex].quantity === 0) {
            portfolio.holdings.splice(holdingIndex, 1);
        }
    }
    await portfolio.save();
    return portfolio;
};

// Buy stock
exports.buyStock = async (req, res) => {
    try {
        const userId = req.user.id; // set by auth middleware
        const { symbol, quantity } = req.body;
        const stock = await Stock.findOne({ symbol: symbol.toUpperCase() });
        if (!stock) return res.status(404).json({ message: 'Stock not found' });
        const portfolio = await updatePortfolio(userId, stock._id, quantity, stock.price, 'buy');
        const transaction = new Transaction({ user: userId, stock: stock._id, type: 'buy', quantity, price: stock.price, total: quantity * stock.price, timestamp: Date.now() });
        await transaction.save();
        res.json({ portfolio, transaction });
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }
};

// Sell stock
exports.sellStock = async (req, res) => {
    try {
        const userId = req.user.id;
        const { symbol, quantity } = req.body;
        const stock = await Stock.findOne({ symbol: symbol.toUpperCase() });
        if (!stock) return res.status(404).json({ message: 'Stock not found' });
        const portfolio = await updatePortfolio(userId, stock._id, quantity, stock.price, 'sell');
        const transaction = new Transaction({ user: userId, stock: stock._id, type: 'sell', quantity, price: stock.price, total: quantity * stock.price, timestamp: Date.now() });
        await transaction.save();
        res.json({ portfolio, transaction });
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }
};
