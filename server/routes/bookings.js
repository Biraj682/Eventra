// const express = require('express');
// const router = express.Router();
// const { bookEvent, confirmBooking, getMyBookings, cancelBooking, sendBookingOTP } = require('../controllers/bookingController');
// const { protect, admin } = require('../middleware/auth');

// router.post('/send-otp', protect, sendBookingOTP);
// router.post('/', protect, bookEvent);
// router.put('/:id/confirm', protect, admin, confirmBooking);
// router.get('/my', protect, getMyBookings);
// router.delete('/:id', protect, cancelBooking);

// module.exports = router;

const express = require('express');
const router = express.Router();
const {
    bookEvent,
    confirmBooking,
    getMyBookings,
    cancelBooking,
    sendBookingOTP,
    submitUpiBooking,
    verifyBooking
} = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/auth');

router.post('/send-otp', protect, sendBookingOTP);
router.post('/upi', protect, submitUpiBooking);
router.post('/', protect, bookEvent);
router.put('/:id/confirm', protect, admin, confirmBooking);
router.patch('/:id/verify', protect, admin, verifyBooking);
router.get('/my', protect, getMyBookings);
router.delete('/:id', protect, cancelBooking);

module.exports = router;