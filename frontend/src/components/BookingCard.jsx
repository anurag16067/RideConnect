import { useState } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { MapPin, Clock, Users, DollarSign, User, Phone } from 'lucide-react';
import { bookingApi } from '../api/bookingApi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const BookingCard = ({ booking, onUpdate }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [showContactInfo, setShowContactInfo] = useState(false);
  const [contactInfo, setContactInfo] = useState(null);
  const { user } = useAuth();

  const formatDate = (date) => {
    return format(new Date(date), 'MMM dd, yyyy');
  };

  const handleAccept = async () => {
    setIsLoading(true);
    try {
      await bookingApi.acceptBooking(booking._id);
      toast.success('Booking accepted successfully');
      onUpdate();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to accept booking');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReject = async () => {
    setIsLoading(true);
    try {
      await bookingApi.rejectBooking(booking._id);
      toast.success('Booking rejected successfully');
      onUpdate();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reject booking');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = async () => {
    setIsLoading(true);
    try {
      await bookingApi.cancelBooking(booking._id);
      toast.success('Booking cancelled successfully');
      onUpdate();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel booking');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetContactInfo = async () => {
    if (contactInfo) {
      setShowContactInfo(!showContactInfo);
      return;
    }

    setIsLoading(true);
    try {
      const info = await bookingApi.getContactInfo(booking._id);
      setContactInfo(info);
      setShowContactInfo(true);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to get contact info');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <MapPin className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">
              {booking.ride.from} → {booking.ride.to}
            </span>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{formatDate(booking.ride.date)} at {booking.ride.time}</span>
            </div>
            
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{booking.seatsBooked} seats</span>
            </div>
            
            <div className="flex items-center space-x-1">
              <DollarSign className="h-4 w-4" />
              <span>${booking.totalPrice}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <User className="h-4 w-4 text-gray-500" />
          <span className="text-sm text-gray-600">
            {user?.userType === 'driver' ? booking.passenger.name : booking.ride.driver?.name}
          </span>
        </div>
      </div>
      
      {booking.message && (
        <p className="text-gray-700 text-sm mb-4">"{booking.message}"</p>
      )}
      
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className={`status-badge status-${booking.status}`}>
            {booking.status}
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* Driver actions - only show for drivers */}
          {user?.userType === 'driver' && booking.status === 'pending' && (
            <>
              <button
                onClick={handleAccept}
                disabled={isLoading}
                className="btn btn-success text-sm"
              >
                Accept
              </button>
              <button
                onClick={handleReject}
                disabled={isLoading}
                className="btn btn-danger text-sm"
              >
                Reject
              </button>
            </>
          )}
          
          {/* Contact info - show for both drivers and passengers on accepted bookings */}
          {booking.status === 'accepted' && (
            <button
              onClick={handleGetContactInfo}
              disabled={isLoading}
              className="btn btn-primary text-sm flex items-center space-x-1"
            >
              <Phone className="h-4 w-4" />
              <span>Contact Info</span>
            </button>
          )}
          
          {/* Cancel button - only show for passengers on their own bookings, or drivers on pending bookings */}
          {['pending', 'accepted'].includes(booking.status) && (
            (user?.userType === 'passenger' && booking.status === 'pending') || 
            (user?.userType === 'driver' && ['pending', 'accepted'].includes(booking.status))
          ) && (
            <button
              onClick={handleCancel}
              disabled={isLoading}
              className="btn btn-secondary text-sm"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
      
      {showContactInfo && contactInfo && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Contact Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600">Driver: {contactInfo.driverName}</p>
              <p className="text-gray-900 font-medium">{contactInfo.driverPhone}</p>
            </div>
            <div>
              <p className="text-gray-600">Passenger: {contactInfo.passengerName}</p>
              <p className="text-gray-900 font-medium">{contactInfo.passengerPhone}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingCard; 