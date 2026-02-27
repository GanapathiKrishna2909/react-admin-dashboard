import axios from 'axios';
import { API_BASE_URL, REQUEST_TIMEOUT, AUTH_TOKEN_KEY, REFRESH_TOKEN_KEY } from '@utils/constants';

/**
 * Central Axios instance. All API calls should go through this.
 * Features:
 *  - Automatic JWT attachment
 *  - Transparent access token refresh on 401
 *  - Request de-duplication for concurrent refreshes
 *  - Normalised error shape
 */
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Track in-flight token refresh to prevent duplicate calls
let refreshPromise = null;

// ─── Request interceptor ─────────────────────────────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (token) config.headers.Authorization = `Bearer ${token}`;

    // Attach request timestamp for latency tracking
    config.metadata = { startTime: Date.now() };
    return config;
  },
  (error) => Promise.reject(error),
);

// ─── Response interceptor ────────────────────────────────────────────────────
api.interceptors.response.use(
  (response) => {
    // Log latency in development
    if (import.meta.env.DEV && response.config.metadata) {
      const ms = Date.now() - response.config.metadata.startTime;
      console.debug(`[API] ${response.config.method?.toUpperCase()} ${response.config.url} — ${ms}ms`);
    }
    return response;
  },
  async (error) => {
    const original = error.config;

    // --- 401 Unauthorized: attempt token refresh ---
    if (error.response?.status === 401 && !original._retried) {
      original._retried = true;

      const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
      if (!refreshToken) {
        clearAuthTokens();
        window.location.href = '/login';
        return Promise.reject(normalizeError(error));
      }

      try {
        // Coalesce concurrent 401s into a single refresh call
        if (!refreshPromise) {
          refreshPromise = axios.post(`${API_BASE_URL}/auth/refresh`, { refreshToken })
            .finally(() => { refreshPromise = null; });
        }

        const { data } = await refreshPromise;
        localStorage.setItem(AUTH_TOKEN_KEY, data.accessToken);
        if (data.refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, data.refreshToken);

        // Retry original request with new token
        original.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(original);
      } catch {
        clearAuthTokens();
        window.location.href = '/login';
        return Promise.reject(normalizeError(error));
      }
    }

    return Promise.reject(normalizeError(error));
  },
);

// ─── Helpers ─────────────────────────────────────────────────────────────────

function clearAuthTokens() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

/**
 * Normalize any Axios error into a consistent shape:
 *  { message, status, code, data }
 */
function normalizeError(error) {
  if (error.response) {
    const { status, data } = error.response;
    return Object.assign(error, {
      message: data?.message ?? data?.error ?? `HTTP ${status}`,
      status,
      code: data?.code,
      data,
    });
  }
  if (error.request) {
    return Object.assign(error, { message: 'Network error — please check your connection.', status: 0 });
  }
  return error;
}

export default api;

// Updated: 2023-10-19

// Updated: 2024-03-09

// Updated: 2024-04-16

// Updated: 2024-05-27

// Updated: 2024-06-12

// Updated: 2024-10-15

// Updated: 2024-11-04

// Updated: 2024-12-30

// Updated: 2025-02-11

// Updated: 2025-02-21

// Updated: 2025-02-23

// Updated: 2025-04-09

// Updated: 2025-05-02

// Updated: 2025-12-17

// Updated: 2026-02-16

// Updated: 2026-02-27
