const Ride = require('../models/Ride');
const Booking = require('../models/Booking');

// @desc    Post a new ride
// @route   POST /api/rides
// @access  Private (Driver only)
const postRide = async (req, res) => {
  try {
    const { from, to, date, time, totalSeats, price, description } = req.body;

    const ride = await Ride.create({
      driver: req.user._id,
      from,
      to,
      date,
      time,
      totalSeats,
      availableSeats: totalSeats,
      price,
      description
    });

    const populatedRide = await Ride.findById(ride._id).populate('driver', 'name email phone');

    res.status(201).json(populatedRide);
  } catch (error) {
    console.error('Post ride error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all rides (with filters)
// @route   GET /api/rides
// @access  Public
const getRides = async (req, res) => {
  try {
    const { from, to, date, minPrice, maxPrice } = req.query;
    
    let query = { isActive: true, status: 'active' };

    // Apply filters with enhanced keyword matching
    if (from) {
      // Create a flexible regex pattern that matches keywords within the location
      // This allows "surat" to match "kamrej, surat" or "surat, gujarat"
      const fromKeywords = from.trim().split(/\s+/).filter(term => term.length > 0);
      if (fromKeywords.length > 0) {
        // Use a simple regex that matches any of the keywords
        const fromPattern = fromKeywords.join('|');
        query.from = { $regex: fromPattern, $options: 'i' };
      }
    }
    
    if (to) {
      // Create a flexible regex pattern that matches keywords within the location
      // This allows "delhi" to match "lalkila, delhi" or "delhi, india"
      const toKeywords = to.trim().split(/\s+/).filter(term => term.length > 0);
      if (toKeywords.length > 0) {
        // Use a simple regex that matches any of the keywords
        const toPattern = toKeywords.join('|');
        query.to = { $regex: toPattern, $options: 'i' };
      }
    }
    
    if (date) {
      const searchDate = new Date(date);
      const nextDay = new Date(searchDate);
      nextDay.setDate(nextDay.getDate() + 1);
      query.date = { $gte: searchDate, $lt: nextDay };
    }
    
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    const rides = await Ride.find(query)
      .populate('driver', 'name email phone')
      .sort({ date: 1, time: 1 });

    res.json(rides);
  } catch (error) {
    console.error('Get rides error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get ride by ID
// @route   GET /api/rides/:id
// @access  Public
const getRideById = async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id)
      .populate('driver', 'name email phone');

    if (!ride) {
      return res.status(404).json({ message: 'Ride not found' });
    }

    res.json(ride);
  } catch (error) {
    console.error('Get ride by ID error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get driver's rides
// @route   GET /api/rides/my-rides
// @access  Private (Driver only)
const getMyRides = async (req, res) => {
  try {
    const rides = await Ride.find({ driver: req.user._id })
      .populate('driver', 'name email phone')
      .sort({ createdAt: -1 });

    res.json(rides);
  } catch (error) {
    console.error('Get my rides error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update ride
// @route   PUT /api/rides/:id
// @access  Private (Driver only)
const updateRide = async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);

    if (!ride) {
      return res.status(404).json({ message: 'Ride not found' });
    }

    // Check if user is the driver
    if (ride.driver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Check if ride has any accepted bookings
    const acceptedBookings = await Booking.countDocuments({
      ride: ride._id,
      status: 'accepted'
    });

    if (acceptedBookings > 0) {
      return res.status(400).json({ 
        message: 'Cannot update ride with accepted bookings' 
      });
    }

    const { from, to, date, time, totalSeats, price, description } = req.body;

    ride.from = from || ride.from;
    ride.to = to || ride.to;
    ride.date = date || ride.date;
    ride.time = time || ride.time;
    ride.price = price || ride.price;
    ride.description = description || ride.description;

    // Update seats if totalSeats changed
    if (totalSeats && totalSeats !== ride.totalSeats) {
      const bookedSeats = ride.totalSeats - ride.availableSeats;
      ride.totalSeats = totalSeats;
      ride.availableSeats = Math.max(0, totalSeats - bookedSeats);
    }

    const updatedRide = await ride.save();
    const populatedRide = await Ride.findById(updatedRide._id)
      .populate('driver', 'name email phone');

    res.json(populatedRide);
  } catch (error) {
    console.error('Update ride error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Cancel ride
// @route   PUT /api/rides/:id/cancel
// @access  Private (Driver only)
const cancelRide = async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);

    if (!ride) {
      return res.status(404).json({ message: 'Ride not found' });
    }

    // Check if user is the driver
    if (ride.driver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    ride.status = 'cancelled';
    ride.isActive = false;

    // Cancel all pending bookings
    await Booking.updateMany(
      { ride: ride._id, status: 'pending' },
      { status: 'cancelled', cancelledBy: 'driver' }
    );

    await ride.save();

    res.json({ message: 'Ride cancelled successfully' });
  } catch (error) {
    console.error('Cancel ride error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  postRide,
  getRides,
  getRideById,
  getMyRides,
  updateRide,
  cancelRide,
}; 