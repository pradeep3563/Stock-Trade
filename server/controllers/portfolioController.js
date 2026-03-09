const Portfolio = require('../models/Portfolio');
const Stock = require('../models/Stock');

// Get user's portfolio with populated holdings
exports.getPortfolio = async (req, res) => {
    try {
        const userId = req.user.id; // set by auth middleware
        const portfolio = await Portfolio.findOne({ user: userId }).populate('holdings.stock', 'symbol name price');
        if (!portfolio) {
            // If no portfolio yet, create a default one
            const newPortfolio = new Portfolio({ user: userId, holdings: [], balance: 100000 });
            await newPortfolio.save();
            return res.json(newPortfolio);
        }
        res.json(portfolio);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
