// const mongoose = require('mongoose');

// const bookingSchema = new mongoose.Schema({
//     userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//     eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
//     status: { type: String, enum: ['confirmed', 'cancelled', 'pending'], default: 'pending' },
//     paymentStatus: { type: String, enum: ['paid', 'not_paid'], default: 'not_paid' },
//     amount: { type: Number, required: true },
//     bookedAt: { type: Date, default: Date.now }
// }, { timestamps: true });

// module.exports = mongoose.model('Booking', bookingSchema);

const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    seatsBooked: { type: Number, default: 1 },
    status: { type: String, enum: ['confirmed', 'cancelled', 'pending', 'rejected'], default: 'pending' },
    paymentStatus: { type: String, enum: ['paid', 'not_paid', 'pending', 'rejected'], default: 'pending' },
    paymentMethod: { type: String, default: 'UPI_MANUAL' },
    utrNumber: { type: String, unique: true, sparse: true, trim: true },
    amount: { type: Number, required: true },
    bookedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);