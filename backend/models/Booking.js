const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  ride: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ride',
    required: true
  },
  passenger: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  seatsBooked: {
    type: Number,
    required: [true, 'Number of seats is required'],
    min: 1,
    max: 8
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected', 'cancelled'],
    default: 'pending'
  },
  totalPrice: {
    type: Number,
    required: true
  },
  message: {
    type: String,
    trim: true,
    maxlength: 200
  },
  cancelledBy: {
    type: String,
    enum: {
      values: ['passenger', 'driver', 'system'],
      message: 'Cancelled by must be passenger, driver, or system'
    }
  },
  cancelledAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

// Index for efficient queries
bookingSchema.index({ ride: 1, passenger: 1 });
bookingSchema.index({ status: 1 });
bookingSchema.index({ passenger: 1, status: 1 });

// Virtual to check if booking is active
bookingSchema.virtual('isActive').get(function() {
  return ['pending', 'accepted'].includes(this.status);
});

// Method to cancel booking
bookingSchema.methods.cancel = function(cancelledBy) {
  this.status = 'cancelled';
  this.cancelledBy = cancelledBy;
  this.cancelledAt = new Date();
  return this.save();
};

module.exports = mongoose.model('Booking', bookingSchema); 