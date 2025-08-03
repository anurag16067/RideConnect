import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { MapPin, Clock, Users, DollarSign, User } from 'lucide-react';

const RideCard = ({ ride }) => {
  const formatDate = (date) => {
    return format(new Date(date), 'MMM dd, yyyy');
  };

  const formatTime = (time) => {
    return time;
  };

  return (
    <div className="relative group bg-blue-50 border-l-4 border-blue-400 shadow-md rounded-xl p-6 mb-4 transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl hover:bg-blue-100">
      {/* Accent bar */}
      {/* <div className="absolute left-0 top-0 h-full w-1 bg-blue-500 rounded-l-xl" /> */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <MapPin className="h-4 w-4 text-blue-500" />
            <span className="text-sm text-blue-700 font-semibold">
              {ride.from} → {ride.to}
            </span>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-blue-800">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{formatDate(ride.date)} at {formatTime(ride.time)}</span>
            </div>
            
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{ride.availableSeats}/{ride.totalSeats} seats</span>
            </div>
            
            <div className="flex items-center space-x-1">
              <DollarSign className="h-4 w-4" />
              <span>${ride.price}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <User className="h-4 w-4 text-blue-400" />
          <span className="text-sm text-blue-700 font-medium">{ride.driver.name}</span>
        </div>
      </div>
      
      {ride.description && (
        <p className="text-blue-900 text-sm mb-4">{ride.description}</p>
      )}
      
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className={`status-badge ${
            ride.status === 'active' ? 'status-accepted' : 
            ride.status === 'completed' ? 'status-pending' : 'status-cancelled'
          }`}>
            {ride.status}
          </span>
          
          {ride.availableSeats === 0 && (
            <span className="status-badge status-rejected">No Seats Available</span>
          )}
        </div>
        
        {ride.availableSeats === 0 ? (
          <span className="text-sm text-gray-500 font-medium">Ride Full</span>
        ) : (
          <Link 
            to={`/rides/${ride._id}`}
            className="btn btn-primary text-sm"
          >
            View Details
          </Link>
        )}
      </div>
    </div>
  );
};

export default RideCard; 