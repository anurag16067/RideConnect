import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Phone, User, ArrowLeft, Copy, Check } from 'lucide-react';
import { bookingApi } from '../api/bookingApi';
import toast from 'react-hot-toast';

const ContactInfo = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [contactInfo, setContactInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    fetchContactInfo();
  }, [bookingId]);

  const fetchContactInfo = async () => {
    setLoading(true);
    try {
      const data = await bookingApi.getContactInfo(bookingId);
      setContactInfo(data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch contact information');
      navigate('/my-bookings');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      toast.success('Copied to clipboard!');
      setTimeout(() => setCopiedField(null), 2000);
    } catch (error) {
      toast.error('Failed to copy to clipboard');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!contactInfo) {
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <button
          onClick={() => navigate('/my-bookings')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to bookings</span>
        </button>
      </div>

      <div className="card">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Phone className="h-8 w-8 text-primary-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Contact Information</h1>
          <p className="text-gray-600">
            Contact details for your accepted booking
          </p>
        </div>

        <div className="space-y-6">
          {/* Driver Information */}
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <User className="h-5 w-5 text-gray-500" />
              <h2 className="text-lg font-medium text-gray-900">Driver</h2>
            </div>
            
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 mb-1">Name</p>
                <p className="font-medium text-gray-900">{contactInfo.driverName}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600 mb-1">Phone Number</p>
                <div className="flex items-center justify-between">
                  <p className="font-medium text-gray-900">{contactInfo.driverPhone}</p>
                  <button
                    onClick={() => copyToClipboard(contactInfo.driverPhone, 'driverPhone')}
                    className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
                  >
                    {copiedField === 'driverPhone' ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    <span className="text-sm">
                      {copiedField === 'driverPhone' ? 'Copied!' : 'Copy'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Passenger Information */}
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <User className="h-5 w-5 text-gray-500" />
              <h2 className="text-lg font-medium text-gray-900">Passenger</h2>
            </div>
            
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 mb-1">Name</p>
                <p className="font-medium text-gray-900">{contactInfo.passengerName}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600 mb-1">Phone Number</p>
                <div className="flex items-center justify-between">
                  <p className="font-medium text-gray-900">{contactInfo.passengerPhone}</p>
                  <button
                    onClick={() => copyToClipboard(contactInfo.passengerPhone, 'passengerPhone')}
                    className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
                  >
                    {copiedField === 'passengerPhone' ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    <span className="text-sm">
                      {copiedField === 'passengerPhone' ? 'Copied!' : 'Copy'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-medium text-blue-900 mb-2">Next Steps</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Contact each other to coordinate pickup details</li>
              <li>• Confirm the exact meeting location and time</li>
              <li>• Exchange any additional information needed</li>
              <li>• Be on time and communicate any changes</li>
            </ul>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => navigate('/my-bookings')}
              className="btn btn-primary"
            >
              Back to My Bookings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo; 