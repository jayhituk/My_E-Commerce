import axios from 'axios';

const API = axios.create({
  baseURL: (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, ''),
});

const isAdminRequest = (config) => {
  const url = config.url || '';
  const method = (config.method || 'get').toLowerCase();

  if (url.startsWith('/admin') || url.startsWith('/orders/admin')) {
    return true;
  }

  const isCatalogWrite =
    ['post', 'put', 'patch', 'delete'].includes(method) &&
    (url.startsWith('/products') || url.startsWith('/categories'));

  return isCatalogWrite;
};

API.interceptors.request.use((config) => {
  const adminToken = localStorage.getItem('adminToken');
  const userToken = localStorage.getItem('userToken');

  const token = isAdminRequest(config)
    ? adminToken
    : userToken || adminToken;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;
