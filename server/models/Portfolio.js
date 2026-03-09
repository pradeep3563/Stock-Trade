const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    holdings: [{
        stock: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Stock',
            required: true
        },
        quantity: {
            type: Number,
            required: true,
            default: 0
        },
        avgBuyPrice: {
            type: Number,
            required: true,
            default: 0
        }
    }],
    totalInvested: {
        type: Number,
        default: 0
    },
    balance: {
        type: Number,
        default: 100000
    }
}, { timestamps: true });

module.exports = mongoose.model('Portfolio', portfolioSchema);
