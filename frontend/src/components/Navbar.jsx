import { Link, useNavigate } from 'react-router-dom';
import { Car, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <Link to="/" className="flex items-center space-x-2">
            <Car className="h-8 w-8 text-white" />
            <span className="text-white text-2xl font-bold tracking-wide">RideConnect</span>
          </Link>
          {/* Links */}
          <div className="flex space-x-4">
            <Link to="/" className="text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-white/20 transition">Home</Link>
            <Link to="/browse" className="text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-white/20 transition">Browse Rides</Link>
            {user?.userType === 'driver' && (
              <Link to="/post-ride" className="text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-white/20 transition">Post Ride</Link>
            )}
            <Link to="/my-bookings" className="text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-white/20 transition">My Bookings</Link>
          </div>
          {/* User actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <div className="flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-lg">
                  <User className="h-5 w-5 text-white" />
                  <span className="text-white text-sm font-medium">{user.name} ({user.userType})</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-white/20 transition"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link to="/login" className="text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-white/20 transition">Login</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 