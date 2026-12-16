const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    fullName: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        default: ''
    },
    gender: {
        type: String,
        enum: ['Nam', 'Nữ', 'Khác'],
        default: 'Khác'
    },
    birthDate: {
        type: Date
    },
    address: {
        type: String,
        default: ''
    }
}, { timestamps: true });

module.exports = mongoose.model(
    'Patient', patientSchema
);