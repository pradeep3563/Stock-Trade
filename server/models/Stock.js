const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
    symbol: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
    },
    name: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    previousClose: {
        type: Number,
        required: true,
    },
    change: {
        type: Number,
        required: true,
    },
    changePercent: {
        type: Number,
        required: true,
    },
    sector: {
        type: String,
        required: true,
    },
    history: [{
        date: { type: Date, required: true },
        price: { type: Number, required: true }
    }]
}, { timestamps: true });

module.exports = mongoose.model('Stock', stockSchema);
