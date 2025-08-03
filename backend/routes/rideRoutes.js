const express = require('express');
const router = express.Router();
const {
  postRide,
  getRides,
  getRideById,
  getMyRides,
  updateRide,
  cancelRide
} = require('../controllers/rideController');
const { protect, isDriver } = require('../middlewares/authMiddleware');

// Public routes
router.get('/', getRides);
router.get('/:id', getRideById);

// Protected routes
router.use(protect);

// Driver only routes
router.post('/', isDriver, postRide);
router.get('/my-rides', isDriver, getMyRides);
router.put('/:id', isDriver, updateRide);
router.put('/:id/cancel', isDriver, cancelRide);

module.exports = router; 