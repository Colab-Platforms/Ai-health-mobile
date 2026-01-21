import axios from 'axios';

// For physical device, replace 'localhost' with your computer's IP address
// Find your IP: Run 'ipconfig' in terminal and look for IPv4 Address
// Your current IP: 192.168.1.197
const api = axios.create({
  baseURL: 'http://192.168.1.197:5000/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(
  config => {
    console.log('API Request:', config.method.toUpperCase(), config.url);
    return config;
  },
  error => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  response => {
    console.log('API Response:', response.status, response.config.url);
    return response;
  },
  error => {
    console.error('API Error:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
    } else if (error.request) {
      console.error('No response received. Check if backend is running and URL is correct.');
    }
    return Promise.reject(error);
  }
);

export default api;
