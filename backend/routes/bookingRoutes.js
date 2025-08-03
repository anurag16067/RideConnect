const express = require('express');
const router = express.Router();
const {
  requestRide,
  getMyBookings,
  getMyRideRequests,
  getRideRequests,
  acceptBooking,
  rejectBooking,
  cancelBooking,
  getContactInfo
} = require('../controllers/bookingController');
const { protect, isDriver, isPassenger } = require('../middlewares/authMiddleware');

// All routes are protected
router.use(protect);

// Passenger routes
router.post('/', isPassenger, requestRide);
router.get('/my-bookings', getMyBookings);

// Driver routes
router.get('/my-ride-requests', isDriver, getMyRideRequests);
router.get('/ride-requests/:rideId', isDriver, getRideRequests);
router.put('/:id/accept', isDriver, acceptBooking);
router.put('/:id/reject', isDriver, rejectBooking);

// Shared routes (both driver and passenger can cancel bookings and access contact info)
router.put('/:id/cancel', cancelBooking);
router.get('/:id/contact-info', getContactInfo);

module.exports = router; 