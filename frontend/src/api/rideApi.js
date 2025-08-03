import axios from 'axios';

const API_URL = '/api/rides';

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

export const rideApi = {
  // Get all rides with filters
  getRides: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        params.append(key, filters[key]);
      }
    });
    
    const response = await api.get(`/?${params.toString()}`);
    return response.data;
  },

  // Get ride by ID
  getRideById: async (id) => {
    const response = await api.get(`/${id}`);
    return response.data;
  },

  // Post new ride (driver only)
  postRide: async (rideData) => {
    const response = await api.post('/', rideData);
    return response.data;
  },

  // Get driver's rides
  getMyRides: async () => {
    const response = await api.get('/my-rides');
    return response.data;
  },

  // Update ride
  updateRide: async (id, rideData) => {
    const response = await api.put(`/${id}`, rideData);
    return response.data;
  },

  // Cancel ride
  cancelRide: async (id) => {
    const response = await api.put(`/${id}/cancel`);
    return response.data;
  },
}; 