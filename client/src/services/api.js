import axios from 'axios';

const rawBackend = (import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000').replace(/\/+$/, '');
const BACKEND_URL = rawBackend.endsWith('/api') ? rawBackend : `${rawBackend}/api`;

const rawAi = (import.meta.env.VITE_AI_URL || 'http://localhost:8000').replace(/\/+$/, '');
const AI_SERVICE_URL = rawAi.endsWith('/api/ai') ? rawAi : `${rawAi}/api/ai`;
const AI_BASE_URL = AI_SERVICE_URL.replace(/\/api\/ai$/, '');

const client = axios.create({
  baseURL: BACKEND_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authApi = {
  login: (credentials) => client.post('/auth/login', credentials),
  register: (userData) => client.post('/auth/register', userData),
  getProfile: () => client.get('/auth/profile'),
};

// Products API
export const productsApi = {
  getAll: (params) => client.get('/products', { params }),
  getById: (id) => client.get(`/products/${id}`),
  create: (data) => client.post('/products', data),
  delete: (id) => client.delete(`/products/${id}`),
};

// Market & Intelligence API
export const marketApi = {
  getPrices: (params) => client.get('/market/prices', { params }),
  getMatches: () => client.get('/market/matches'),
  getStats: () => client.get('/market/stats'),
};

// Orders API
export const ordersApi = {
  getAll: () => client.get('/orders'),
  create: (data) => client.post('/orders', data),
  updateStatus: (id, status) => client.patch(`/orders/${id}/status`, { status }),
};

// AI Engine API
export const aiApi = {
  nlpAssistant: (query, userRole = 'FARMER', language = 'en') =>
    axios.post(`${AI_SERVICE_URL}/nlp-assistant`, { query, user_role: userRole, language }),
  predictPrice: (payload) =>
    axios.post(`${AI_SERVICE_URL}/price-forecast`, payload),
  demandForecast: (payload) =>
    axios.post(`${AI_SERVICE_URL}/demand-forecast`, payload),
  simulateSupplyChain: (payload) =>
    axios.post(`${AI_BASE_URL}/simulator/compare`, payload),
};

export default client;
