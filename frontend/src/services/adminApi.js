import axios from "axios";

const API_BASE = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

const adminApi = axios.create({
  baseURL: `${API_BASE}/admin`,
});

adminApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Customers
export const getAllCustomers = (search = "") =>
  adminApi.get("/customers", { params: search ? { search } : {} });

export const getCustomerById = (id) =>
  adminApi.get(`/customers/${id}`);

export const updateCustomer = (id, payload) =>
  adminApi.put(`/customers/${id}`, payload);

export const toggleBlockCustomer = (id) =>
  adminApi.patch(`/customers/${id}/block`);

export const deleteCustomer = (id) =>
  adminApi.delete(`/customers/${id}`);

// Admins
export const getAllAdmins = (search = "") =>
  adminApi.get("/admins", { params: search ? { search } : {} });

export const getAdminById = (id) =>
  adminApi.get(`/admins/${id}`);

export const updateAdmin = (id, payload) =>
  adminApi.put(`/admins/${id}`, payload);

export const toggleBlockAdmin = (id) =>
  adminApi.patch(`/admins/${id}/block`);

export const deleteAdmin = (id) =>
  adminApi.delete(`/admins/${id}`);

export default adminApi;
