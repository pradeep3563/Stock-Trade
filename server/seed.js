require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Stock = require('./models/Stock');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected');
    } catch (err) {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    }
};

const seed = async () => {
    await connectDB();
    // Create admin user
    const adminEmail = 'admin@shopez.com';
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
        const salt = await bcrypt.genSalt(10);
        const hashed = await bcrypt.hash('AdminPass123', salt);
        await User.create({ name: 'Admin', email: adminEmail, password: hashed, role: 'admin' });
        console.log('Admin user created');
    } else {
        console.log('Admin user already exists');
    }

    // Sample stock data
    const stocks = [
        { symbol: 'AAPL', name: 'Apple Inc.', price: 150, previousClose: 148, change: 2, changePercent: 1.35, sector: 'Technology', history: [] },
        { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 2800, previousClose: 2750, change: 50, changePercent: 1.81, sector: 'Technology', history: [] },
        { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 3400, previousClose: 3450, change: -50, changePercent: -1.45, sector: 'Consumer Cyclical', history: [] },
        { symbol: 'MSFT', name: 'Microsoft Corp.', price: 300, previousClose: 295, change: 5, changePercent: 1.69, sector: 'Technology', history: [] },
        { symbol: 'TSLA', name: 'Tesla Inc.', price: 750, previousClose: 740, change: 10, changePercent: 1.35, sector: 'Consumer Cyclical', history: [] },
    ];

    for (const s of stocks) {
        const exists = await Stock.findOne({ symbol: s.symbol });
        if (!exists) {
            await Stock.create(s);
            console.log(`Created stock ${s.symbol}`);
        }
    }

    console.log('Seeding completed');
    process.exit();
};

seed();
