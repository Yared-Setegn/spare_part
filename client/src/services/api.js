import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

let apiResolved = false;

const ensureApiBaseUrl = async () => {
  if (apiResolved) return; // run only once
  apiResolved = true;

  if (process.env.REACT_APP_API_URL) {
    api.defaults.baseURL = process.env.REACT_APP_API_URL;
    return;
  }

  // Optional: try other ports
  const ports = [5000, 5001, 5002];
  for (const port of ports) {
    try {
      const controller = new AbortController();
      const id = setTimeout(() => controller.abort(), 2500);
      const res = await fetch(`http://localhost:${port}/api/health`, { signal: controller.signal });
      clearTimeout(id);
      if (res.ok) {
        api.defaults.baseURL = `http://localhost:${port}/api`;
        console.info('[api] detected backend at', api.defaults.baseURL);
        return;
      }
    } catch (err) { /* ignore */ }
  }

  console.warn('[api] backend not detected, using default', api.defaults.baseURL);
};

// Add auth token
api.interceptors.request.use(async (config) => {
  if (!apiResolved) await ensureApiBaseUrl();
  const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, (error) => Promise.reject(error));

// Handle errors
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 429) {
      console.warn('Rate limit reached. Slow down requests.');
      alert('Too many requests. Please wait a few seconds.');
    }
    if (err.response?.status === 401) {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('token');
    }
    return Promise.reject(err);
  }
);

// Mock data for development
const mockDashboardData = {
  totalProducts: 42,
  totalOrders: 128,
  totalRevenue: 125000,
  pendingOrders: 8,
  recentOrders: [
    { id: 'ord_001', customerName: 'John Doe', totalAmount: 1500, status: 'Completed', date: new Date() },
    { id: 'ord_002', customerName: 'Jane Smith', totalAmount: 2300, status: 'Pending', date: new Date(Date.now() - 86400000) },
    { id: 'ord_003', customerName: 'Bob Johnson', totalAmount: 1800, status: 'Shipped', date: new Date(Date.now() - 172800000) }
  ]
};

// Dashboard API
export const getDashboardStats = async () => {
  if (process.env.NODE_ENV === 'development') {
    try {
      const res = await api.get('/dashboard/stats');
      return res.data.success ? res.data.data : res.data;
    } catch {
      return mockDashboardData;
    }
  }
  const res = await api.get('/dashboard/stats');
  return res.data.success ? res.data.data : res.data;
};

export default api;
