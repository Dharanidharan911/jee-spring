import axios from 'axios';

const TOKEN_KEY = 'jee_token';

/**
 * Central Axios instance for all API calls.
 * baseURL is read from .env via Vite's import.meta.env.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// ── Request interceptor ──────────────────────────────────────────────────────
// Attaches Authorization: Bearer <token> to every outgoing request.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor ─────────────────────────────────────────────────────
// • Normalises error messages from the Spring backend.
// • On 401 / 403 → clears the stale token and fires a custom event so
//   AuthContext can reset state without a direct import (avoids circular deps).
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    // Only treat 401 Unauthorized as a forced-logout trigger.
    // 403 Forbidden means the user is authenticated but lacks permission — we
    // do NOT clear the session for that (e.g., admin hitting a student-only route).
    if (status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      window.dispatchEvent(new CustomEvent('jee:unauthorized'));
    }

    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'An unexpected error occurred';

    return Promise.reject(new Error(message));
  }
);

export default api;
