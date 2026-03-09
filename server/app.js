const express = require('express');
const adminRoutes = require('./routes/admin');
const adminOnly = require('./middleware/adminOnly');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require('cors');

// Route imports
const authRoutes = require('./routes/auth');
const stockRoutes = require('./routes/stock');
const transactionRoutes = require('./routes/transaction');
const portfolioRoutes = require('./routes/portfolio');

// Middleware imports
const { protect } = require('./middleware/auth');
const { errorHandler } = require('./middleware/errorHandler');

dotenv.config();

const app = express();

// Connect to DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Public routes
app.use('/api/auth', authRoutes);

// Protected routes
app.use('/api/stocks', protect, stockRoutes);
app.use('/api/trade', protect, transactionRoutes);
app.use('/api/portfolio', protect, portfolioRoutes);
// Admin routes (protected, admin only)
app.use('/api/admin', protect, adminOnly, adminRoutes);

// Error handling
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;
