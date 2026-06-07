import axios from 'axios';
import toast from 'react-hot-toast';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Request Interceptor: Attach Token
api.interceptors.request.use(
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

// Response Interceptor: Global Error Handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Check if error response exists
    if (error.response) {
      const status = error.response.status;
      const message = error.response.data?.message || 'Something went wrong on the server.';
      
      if (status === 401) {
        toast.error('Session expired. Please log in again.');
        // Optional: clear localStorage and redirect to login
        // localStorage.removeItem('token');
        // window.location.href = '/login';
      } else if (status === 404) {
        toast.error(`Not Found: ${message}`);
      } else if (status >= 500) {
        toast.error(`Server Error: ${message}`);
      } else {
        toast.error(`Error: ${message}`);
      }
    } else if (error.request) {
      // Network error (Server down, CORS, etc.)
      toast.error('Network Error: Please check your internet connection or ensure the server is running.');
    } else {
      toast.error(`Unexpected Error: ${error.message}`);
    }

    return Promise.reject(error);
  }
);

export default api;
