const Booking = require('../models/Booking');
const Ride = require('../models/Ride');
const User = require('../models/User');

// @desc    Request a ride
// @route   POST /api/bookings
// @access  Private (Passenger only)
const requestRide = async (req, res) => {
  try {
    const { rideId, seatsBooked, message } = req.body;

    // Check if ride exists and is active
    const ride = await Ride.findById(rideId);
    if (!ride || !ride.isActive || ride.status !== 'active') {
      return res.status(404).json({ message: 'Ride not available' });
    }

    // Check if user is trying to book their own ride
    if (ride.driver.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot book your own ride' });
    }

    // Check if user already has a pending or accepted booking for this ride
    const existingBooking = await Booking.findOne({
      ride: rideId,
      passenger: req.user._id,
      status: { $in: ['pending', 'accepted'] }
    });

    if (existingBooking) {
      return res.status(400).json({ message: 'You already have a booking for this ride' });
    }

    // Check if enough seats are available
    if (seatsBooked > ride.availableSeats) {
      return res.status(400).json({ message: 'Not enough seats available' });
    }

    const totalPrice = ride.price * seatsBooked;

    const booking = await Booking.create({
      ride: rideId,
      passenger: req.user._id,
      seatsBooked,
      totalPrice,
      message
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate('ride')
      .populate('passenger', 'name email phone');

    res.status(201).json(populatedBooking);
  } catch (error) {
    console.error('Request ride error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user's bookings
// @route   GET /api/bookings/my-bookings
// @access  Private
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ passenger: req.user._id })
      .populate({
        path: 'ride',
        populate: { path: 'driver', select: 'name email phone' }
      })
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    console.error('Get my bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get driver's ride requests (all bookings for their rides)
// @route   GET /api/bookings/my-ride-requests
// @access  Private (Driver only)
const getMyRideRequests = async (req, res) => {
  try {
    // First get all rides by this driver
    const rides = await Ride.find({ driver: req.user._id });
    const rideIds = rides.map(ride => ride._id);

    // Then get all bookings for these rides
    const bookings = await Booking.find({ ride: { $in: rideIds } })
      .populate('passenger', 'name email phone')
      .populate({
        path: 'ride',
        select: 'from to date time price totalSeats availableSeats'
      })
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    console.error('Get my ride requests error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get ride requests (for drivers)
// @route   GET /api/bookings/ride-requests/:rideId
// @access  Private (Driver only)
const getRideRequests = async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.rideId);
    
    if (!ride) {
      return res.status(404).json({ message: 'Ride not found' });
    }

    // Check if user is the driver
    if (ride.driver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const bookings = await Booking.find({ ride: req.params.rideId })
      .populate('passenger', 'name email phone')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    console.error('Get ride requests error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Accept booking request
// @route   PUT /api/bookings/:id/accept
// @access  Private (Driver only)
const acceptBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('ride')
      .populate('passenger', 'name email phone');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user is the driver
    if (booking.ride.driver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Check if booking is pending
    if (booking.status !== 'pending') {
      return res.status(400).json({ message: 'Booking is not pending' });
    }

    // Check if enough seats are still available
    if (booking.seatsBooked > booking.ride.availableSeats) {
      return res.status(400).json({ message: 'Not enough seats available' });
    }

    // Update booking status
    booking.status = 'accepted';
    await booking.save();

    // Update ride available seats
    booking.ride.availableSeats -= booking.seatsBooked;
    await booking.ride.save();

    res.json(booking);
  } catch (error) {
    console.error('Accept booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Reject booking request
// @route   PUT /api/bookings/:id/reject
// @access  Private (Driver only)
const rejectBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('ride');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user is the driver
    if (booking.ride.driver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Check if booking is pending
    if (booking.status !== 'pending') {
      return res.status(400).json({ message: 'Booking is not pending' });
    }

    booking.status = 'rejected';
    await booking.save();

    res.json({ message: 'Booking rejected successfully' });
  } catch (error) {
    console.error('Reject booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Cancel booking (passenger or driver)
// @route   PUT /api/bookings/:id/cancel
// @access  Private
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('ride')
      .populate('passenger', 'name email phone');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user is the passenger or the driver
    const isPassenger = booking.passenger._id.toString() === req.user._id.toString();
    const isDriver = booking.ride.driver.toString() === req.user._id.toString();

    if (!isPassenger && !isDriver) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Check if booking can be cancelled
    if (!['pending', 'accepted'].includes(booking.status)) {
      return res.status(400).json({ message: 'Booking cannot be cancelled' });
    }

    // Store the original status before cancelling
    const originalStatus = booking.status;

    // Determine who is cancelling
    const cancelledBy = isPassenger ? 'passenger' : 'driver';

    await booking.cancel(cancelledBy);

    // If booking was accepted, update ride available seats
    if (originalStatus === 'accepted') {
      booking.ride.availableSeats += booking.seatsBooked;
      await booking.ride.save();
    }

    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get contact information for accepted booking
// @route   GET /api/bookings/:id/contact-info
// @access  Private
const getContactInfo = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('ride')
      .populate('passenger', 'name phone')
      .populate({
        path: 'ride',
        populate: { path: 'driver', select: 'name phone' }
      });

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user is involved in this booking
    const isPassenger = booking.passenger._id.toString() === req.user._id.toString();
    const isDriver = booking.ride.driver._id.toString() === req.user._id.toString();

    if (!isPassenger && !isDriver) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Only return contact info if booking is accepted
    if (booking.status !== 'accepted') {
      return res.status(400).json({ message: 'Contact information only available for accepted bookings' });
    }

    res.json({
      driverPhone: booking.ride.driver.phone,
      driverName: booking.ride.driver.name,
      passengerPhone: booking.passenger.phone,
      passengerName: booking.passenger.name
    });
  } catch (error) {
    console.error('Get contact info error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  requestRide,
  getMyBookings,
  getMyRideRequests,
  getRideRequests,
  acceptBooking,
  rejectBooking,
  cancelBooking,
  getContactInfo,
}; 