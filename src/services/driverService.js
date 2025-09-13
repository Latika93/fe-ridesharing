import { authService } from './authService';

// Driver-specific API service functions
export const driverService = {
  // Get driver profile
  getDriverProfile: async (driverId) => {
    try {
      const response = await authService.authenticatedRequest('GET', `/driver/${driverId}`);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to fetch driver profile');
    }
  },

  // Update driver availability status
  updateDriverStatus: async (driverId, isAvailable) => {
    try {
      const response = await authService.authenticatedRequest('PATCH', `/driver/${driverId}/status`, {
        isAvailable
      });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to update driver status');
    }
  },

  // Update driver location
  updateDriverLocation: async (driverId, locationData) => {
    try {
      const response = await authService.authenticatedRequest('POST', `/driver/${driverId}/location`, locationData);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to update driver location');
    }
  },

  // Get driver's current location
  getDriverLocation: async (driverId) => {
    try {
      const response = await authService.authenticatedRequest('GET', `/driver/${driverId}/location`);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to fetch driver location');
    }
  },

  // Get driver's location history
  getDriverLocationHistory: async (driverId, limit = 10) => {
    try {
      const response = await authService.authenticatedRequest('GET', `/driver/${driverId}/location/history?limit=${limit}`);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to fetch driver location history');
    }
  }
};

// Location tracking utilities
export const locationUtils = {
  // Get current geolocation
  getCurrentPosition: () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: new Date().toISOString()
          });
        },
        (error) => {
          reject(new Error(`Geolocation error: ${error.message}`));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );
    });
  },

  // Watch position for continuous tracking
  watchPosition: (callback, errorCallback) => {
    if (!navigator.geolocation) {
      errorCallback(new Error('Geolocation is not supported by this browser'));
      return null;
    }

    return navigator.geolocation.watchPosition(
      (position) => {
        callback({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          speed: position.coords.speed,
          heading: position.coords.heading,
          timestamp: new Date().toISOString()
        });
      },
      errorCallback,
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000
      }
    );
  },

  // Stop watching position
  clearWatch: (watchId) => {
    if (watchId && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchId);
    }
  }
};

