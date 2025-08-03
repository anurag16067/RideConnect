import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { MapPin, Clock, Users, DollarSign, User, MessageSquare, ArrowLeft, Calendar } from 'lucide-react';
import { rideApi } from '../api/rideApi';
import { bookingApi } from '../api/bookingApi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const RideDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [ride, setRide] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    seatsBooked: 1,
    message: '',
  });

  useEffect(() => {
    fetchRide();
  }, [id]);

  const fetchRide = async () => {
    setLoading(true);
    try {
      const data = await rideApi.getRideById(id);
      setRide(data);
    } catch (error) {
      toast.error('Failed to fetch ride details');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingForm({
      ...bookingForm,
      [name]: value,
    });
  };

  const handleRequestRide = async (e) => {
    e.preventDefault();
    
    if (bookingForm.seatsBooked > ride.availableSeats) {
      toast.error('Not enough seats available');
      return;
    }

    setBookingLoading(true);
    try {
      await bookingApi.requestRide({
        rideId: ride._id,
        seatsBooked: parseInt(bookingForm.seatsBooked),
        message: bookingForm.message,
      });
      toast.success('Ride request sent successfully!');
      navigate('/my-bookings');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to request ride');
    } finally {
      setBookingLoading(false);
    }
  };

  const formatDate = (date) => {
    return format(new Date(date), 'EEEE, MMMM dd, yyyy');
  };

  const formatTime = (time) => {
    return time;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!ride) {
    return null;
  }

  const isOwnRide = user._id === ride.driver._id;
  const canBook = !isOwnRide && ride.status === 'active' && ride.availableSeats > 0;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to rides</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Ride Details */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {ride.from} → {ride.to}
              </h1>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <User className="h-4 w-4" />
                <span>Driver: {ride.driver.name}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Date</p>
                  <p className="font-medium">{formatDate(ride.date)}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Time</p>
                  <p className="font-medium">{formatTime(ride.time)}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Seats</p>
                  <p className="font-medium">
                    {ride.availableSeats}/{ride.totalSeats} available
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <DollarSign className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Price per seat</p>
                  <p className="font-medium">${ride.price}</p>
                </div>
              </div>
            </div>

            {ride.description && (
              <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Description</h3>
                <p className="text-gray-700">{ride.description}</p>
              </div>
            )}

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className={`status-badge ${
                  ride.status === 'active' ? 'status-accepted' : 
                  ride.status === 'completed' ? 'status-pending' : 'status-cancelled'
                }`}>
                  {ride.status}
                </span>
                
                {ride.availableSeats === 0 && (
                  <span className="status-badge status-rejected">Full</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <div className="lg:col-span-1">
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Request Ride</h2>
            
            {isOwnRide ? (
              <div className="text-center py-8">
                <p className="text-gray-600 mb-4">This is your own ride</p>
                <button
                  onClick={() => navigate('/my-bookings')}
                  className="btn btn-primary"
                >
                  View Requests
                </button>
              </div>
            ) : ride.status !== 'active' ? (
              <div className="text-center py-8">
                <p className="text-gray-600">This ride is not available for booking</p>
              </div>
            ) : ride.availableSeats === 0 ? (
              <div className="text-center py-8">
                <div className="text-red-500 mb-4">
                  <Users className="h-12 w-12 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Ride is Full</h3>
                <p className="text-gray-600 mb-4">All seats have been booked for this ride</p>
                <p className="text-sm text-gray-500">
                  Available: {ride.availableSeats}/{ride.totalSeats} seats
                </p>
              </div>
            ) : (
              <form onSubmit={handleRequestRide} className="space-y-4">
                <div>
                  <label htmlFor="seatsBooked" className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Seats
                  </label>
                  <select
                    id="seatsBooked"
                    name="seatsBooked"
                    value={bookingForm.seatsBooked}
                    onChange={handleBookingChange}
                    className="input"
                    required
                  >
                    {Array.from({ length: Math.min(ride.availableSeats, 4) }, (_, i) => i + 1).map((seats) => (
                      <option key={seats} value={seats}>
                        {seats} {seats === 1 ? 'seat' : 'seats'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message to Driver (Optional)
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <textarea
                      id="message"
                      name="message"
                      value={bookingForm.message}
                      onChange={handleBookingChange}
                      className="input pl-10 resize-none"
                      rows="3"
                      placeholder="Add a message for the driver..."
                      maxLength="200"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {bookingForm.message.length}/200 characters
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Price per seat:</span>
                    <span className="font-medium">${ride.price}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Seats requested:</span>
                    <span className="font-medium">{bookingForm.seatsBooked}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Total:</span>
                      <span className="font-bold text-lg">${(ride.price * bookingForm.seatsBooked).toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={bookingLoading}
                  className="w-full btn btn-primary"
                >
                  {bookingLoading ? 'Requesting...' : 'Request Ride'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RideDetails; 