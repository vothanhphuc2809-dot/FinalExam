const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    patientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patient',
        required: true
    },
    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctor',
        required: true
    },
    scheduleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Schedule',
        required: true
    },
    queueNumber: {
        type: Number,
        required: true,
        min: 1
    },
    reason: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: String,
        enum: [
            'pending',
            'confirmed',
            'checked-in',
            'completed',
            'cancelled'
        ],
        default: 'pending'
    },
    note: {
        type: String,
        default: ''
    }
}, { timestamps: true });

appointmentSchema.index(
    { scheduleId: 1, queueNumber: 1 },
    { unique: true }
);

module.exports = mongoose.model(
    'Appointment', appointmentSchema
);