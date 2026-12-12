const mongoose = require('mongoose');

const movementSchema = new mongoose.Schema(
    {
        type: {
            type: String,
            enum: ['IN', 'OUT'],
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
            min: 1,
        },
        // billRef: {
        //     type: String,
        //     trim: true,
        //     default: '',
        // },
    },
    { 
        timestamps: true 
    }
);

const stockSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        quantity: {
            type: Number,
            required: true,
            min: 0,
            default: 0,
        },
        unit: {
            type: String,
            enum: ['pcs', 'nos', 'box', 'kg'],
            required: true,
            default: 'pcs',
        },
        // billRef: {
        //     type: String,
        //     trim: true,
        //     default: '',
        // },
        movements: [movementSchema],
    },
    { 
        timestamps: true 
    }
);

module.exports = mongoose.model('Stock', stockSchema);