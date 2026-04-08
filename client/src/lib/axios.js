import axios from 'axios';

import { BASIC_URL } from '../config/api';

// Shared Axios instance with base URL and JSON headers
export const apiClient = axios.create({
  baseURL: BASIC_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Inject Authorization header when token is available
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Global error handling interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    let errorMessage = 'An unexpected error occurred';

    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      errorMessage = data?.message || `Request failed with status ${status}`;

      // Handle specific status codes
      if (status === 401) {
        // Unauthorized - clear token and redirect to login
        localStorage.removeItem('token');
        window.location.href = '/auth';
        errorMessage = 'Session expired. Please login again.';
      } else if (status === 403) {
        errorMessage = 'Access denied';
      } else if (status === 404) {
        errorMessage = 'Resource not found';
      } else if (status === 500) {
        errorMessage = 'Server error. Please try again later.';
      }
    } else if (error.request) {
      // Network error
      errorMessage = 'Network error. Please check your connection.';
    }

    // Show error toast (we'll implement this globally)
    if (window.showErrorToast) {
      window.showErrorToast(errorMessage);
    } else {
      console.error('Error:', errorMessage);
    }

    return Promise.reject(error);
  }
);
