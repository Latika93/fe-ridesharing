import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:9800';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token expiration
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API service functions for authentication
export const authService = {
  // Driver Registration
  registerDriver: async (driverData) => {
    try {
      const response = await apiClient.post('/auth/register/driver', driverData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Driver registration failed');
    }
  },

  // Rider Registration
  registerRider: async (riderData) => {
    try {
      const response = await apiClient.post('/auth/register/rider', riderData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Rider registration failed');
    }
  },

  // Login
  login: async (credentials) => {
    try {
      const response = await apiClient.post('/auth/login', credentials);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  },

  // Verify Registration Token
  verifyToken: async (token) => {
    try {
      const response = await apiClient.get('/auth/verifyRegistrationToken', {
        params: { token }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Token verification failed');
    }
  },

  // Logout
  logout: async () => {
    try {
      const response = await apiClient.post('/auth/logout');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Logout failed');
    }
  },

  // Get user profile (authenticated)
  getUserProfile: async () => {
    try {
      const response = await apiClient.get('/auth/profile');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch user profile');
    }
  },

  // Get driver profile by ID
  getDriverProfile: async (driverId) => {
    try {
      const response = await apiClient.get(`/driver/${driverId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch driver profile');
    }
  },

  // Get rider profile by ID
  getRiderProfile: async (riderId) => {
    try {
      const response = await apiClient.get(`/rider/${riderId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch rider profile');
    }
  },

  // Update user profile (authenticated)
  updateUserProfile: async (profileData) => {
    try {
      const response = await apiClient.put('/auth/profile', profileData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update profile');
    }
  },

  // Generic authenticated API call
  authenticatedRequest: async (method, endpoint, data = null) => {
    try {
      const response = await apiClient({
        method,
        url: endpoint,
        data
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'API request failed');
    }
  }
};

// Helper function to get auth headers
export const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Helper function to set token
export const setAuthToken = (token) => {
  localStorage.setItem('token', token);
};

// Helper function to remove token
export const removeAuthToken = () => {
  localStorage.removeItem('token');
};
