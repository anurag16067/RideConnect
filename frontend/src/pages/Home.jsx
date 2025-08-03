import { Link } from 'react-router-dom';
import { Car, Users, MapPin, ShieldCheck } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col items-center justify-center py-12 px-4">
      {/* Hero Section */}
      <div className="max-w-2xl w-full text-center mb-12">
        <div className="flex justify-center mb-4">
          <Car className="h-16 w-16 text-blue-600" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Welcome to <span className="text-blue-600">RideConnect</span>
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          The easiest way to share rides between cities. Drivers can post rides, passengers can search and book, and everyone saves time and money!
        </p>
        <Link
          to="/browse"
          className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold text-lg shadow-lg hover:from-blue-700 hover:to-purple-700 transition"
        >
          Browse Rides
        </Link>
      </div>

      {/* Features Section */}
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center hover:scale-105 transition-all duration-300 cursor-pointer">
          <MapPin className="h-10 w-10 text-blue-500 mb-2" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Flexible Routes</h3>
          <p className="text-gray-600 text-center">Find or offer rides from any city, town, or landmark. Search with keywords for maximum flexibility.</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center hover:scale-105 transition-all duration-300 cursor-pointer">
          <Users className="h-10 w-10 text-purple-500 mb-2" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Community Driven</h3>
          <p className="text-gray-600 text-center">Connect with trusted drivers and passengers. See profiles and manage your bookings easily.</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center hover:scale-105 transition-all duration-300 cursor-pointer">
          <ShieldCheck className="h-10 w-10 text-green-500 mb-2" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Secure & Private</h3>
          <p className="text-gray-600 text-center">Your contact info is only shared after booking acceptance. Enjoy safe, private coordination.</p>
        </div>
      </div>
    </div>
  );
};

export default Home; 