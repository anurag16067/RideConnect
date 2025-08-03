import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import BrowseRides from './pages/BrowseRides';
import PostRide from './pages/PostRide';
import RideDetails from './pages/RideDetails';
import MyBookings from './pages/MyBookings';
import ContactInfo from './pages/ContactInfo';
import Home from './pages/Home';

// Protected Route Component
const ProtectedRoute = ({ children, allowedUserTypes = [] }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedUserTypes.length > 0 && !allowedUserTypes.includes(user?.userType)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {isAuthenticated && <Navbar />}
      
      <main className="container mx-auto px-4 py-8">
        <Routes>
          {/* Public routes */}
          <Route 
            path="/login" 
            element={!isAuthenticated ? <Login /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/register" 
            element={!isAuthenticated ? <Register /> : <Navigate to="/" replace />} 
          />
          
          {/* Protected routes */}
          <Route 
            path="/" 
            element={<Home />} 
          />
          
          <Route 
            path="/post-ride" 
            element={
              <ProtectedRoute allowedUserTypes={['driver']}>
                <PostRide />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/rides/:id" 
            element={
              <ProtectedRoute>
                <RideDetails />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/my-bookings" 
            element={
              <ProtectedRoute>
                <MyBookings />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/contact-info/:bookingId" 
            element={
              <ProtectedRoute>
                <ContactInfo />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/browse" 
            element={
              <ProtectedRoute>
                <BrowseRides />
              </ProtectedRoute>
            } 
          />
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App; 