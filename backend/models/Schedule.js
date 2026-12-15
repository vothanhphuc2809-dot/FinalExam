const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctor',
        required: true
    },
    date: {
        type: String,
        required: true
    },
    startTime: {
        type: String,
        required: true
    },
    endTime: {
        type: String,
        required: true
    },
    capacity: {
        type: Number,
        default: 10,
        min: 1
    },
    bookedCount: {
        type: Number,
        default: 0,
        min: 0
    },
    active: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

scheduleSchema.index(
    { doctorId: 1, date: 1, startTime: 1 },
    { unique: true }
);

module.exports = mongoose.model(
    'Schedule', scheduleSchema
);