import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // apna existing baseURL rakhein
  withCredentials: true,
});

// Request interceptor: har call me token lagao
API.interceptors.request.use((config) => {
  const adminToken = localStorage.getItem("adminToken");
  const userToken = localStorage.getItem("userToken");
  const token = adminToken || userToken;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: 401 aane par token refresh karo
API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Sirf user token ke liye refresh chalao (admin ke liye nahi, jab tak admin refresh na banao)
    const hasUserToken = Boolean(localStorage.getItem("userToken"));

    if (
      error.response?.status === 401 &&
      hasUserToken &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/users/refresh-token") &&
      !originalRequest.url.includes("/users/login")
    ) {
      originalRequest._retry = true;

      try {
        const res = await API.post("/users/refresh-token");
        const newToken = res.data.token;

        localStorage.setItem("userToken", newToken);
        originalRequest.headers.Authorization = `Bearer ${newToken}`;

        return API(originalRequest);
      } catch (refreshError) {
        // Refresh token bhi expire ya invalid hai -> force logout
        localStorage.removeItem("userToken");
        localStorage.removeItem("user");
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default API;
