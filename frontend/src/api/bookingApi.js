import axios from 'axios';

const API_URL = '/api/bookings';

// Create axios instance with auth header
const api = axios.create({
  baseURL: API_URL,
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const bookingApi = {
  // Request a ride
  requestRide: async (bookingData) => {
    const response = await api.post('/', bookingData);
    return response.data;
  },

  // Get user's bookings
  getMyBookings: async () => {
    const response = await api.get('/my-bookings');
    return response.data;
  },

  // Get driver's ride requests (all bookings for their rides)
  getMyRideRequests: async () => {
    const response = await api.get('/my-ride-requests');
    return response.data;
  },

  // Get ride requests (for drivers)
  getRideRequests: async (rideId) => {
    const response = await api.get(`/ride-requests/${rideId}`);
    return response.data;
  },

  // Accept booking request
  acceptBooking: async (bookingId) => {
    const response = await api.put(`/${bookingId}/accept`);
    return response.data;
  },

  // Reject booking request
  rejectBooking: async (bookingId) => {
    const response = await api.put(`/${bookingId}/reject`);
    return response.data;
  },

  // Cancel booking
  cancelBooking: async (bookingId) => {
    const response = await api.put(`/${bookingId}/cancel`);
    return response.data;
  },

  // Get contact information for accepted booking
  getContactInfo: async (bookingId) => {
    const response = await api.get(`/${bookingId}/contact-info`);
    return response.data;
  },
}; 