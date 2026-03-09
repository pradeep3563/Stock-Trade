const Stock = require('../models/Stock');

// Helper to drift price
const applyDrift = async (stock) => {
    const drift = 1 + (Math.random() * 0.04 - 0.02); // +/- 2%
    let newPrice = stock.price * drift;
    if (newPrice < 0.01) newPrice = 0.01;

    stock.price = newPrice;
    stock.change = stock.price - stock.previousClose;
    stock.changePercent = (stock.change / stock.previousClose) * 100;

    // Add to history occasionally (10% chance to simulate chart updates)
    if (Math.random() > 0.9) {
        stock.history.push({ date: new Date(), price: newPrice });
        if (stock.history.length > 30) stock.history.shift();
    }

    return await stock.save();
};

// Get all stocks
exports.getAllStocks = async (req, res) => {
    try {
        const stocks = await Stock.find({});
        // Drift all stocks before returning
        const updatedStocks = await Promise.all(stocks.map(applyDrift));
        res.json(updatedStocks);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get stock by symbol
exports.getStockBySymbol = async (req, res) => {
    try {
        const { symbol } = req.params;
        const stock = await Stock.findOne({ symbol: symbol.toUpperCase() });
        if (!stock) return res.status(404).json({ message: 'Stock not found' });

        const updatedStock = await applyDrift(stock);
        res.json(updatedStock);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
