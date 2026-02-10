import api from './api';
import { AUTH_TOKEN_KEY, REFRESH_TOKEN_KEY, SESSION_USER_KEY } from '@utils/constants';

/**
 * Authentication service — wraps all /auth/* endpoints.
 */
const authService = {
  /**
   * Login with email + password. Stores tokens locally.
   * @returns {{ user, accessToken, refreshToken }}
   */
  async login({ email, password, rememberMe = false }) {
    const { data } = await api.post('/auth/login', { email, password });
    const { accessToken, refreshToken, user } = data;

    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem(AUTH_TOKEN_KEY, accessToken);
    storage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    localStorage.setItem(SESSION_USER_KEY, JSON.stringify(user));

    return { user, accessToken, refreshToken };
  },

  /**
   * Log out: revoke server token and clear local storage.
   */
  async logout() {
    try {
      const token = localStorage.getItem(REFRESH_TOKEN_KEY) ?? sessionStorage.getItem(REFRESH_TOKEN_KEY);
      if (token) await api.post('/auth/logout', { refreshToken: token });
    } catch {
      // Swallow errors — always clear local state
    } finally {
      [AUTH_TOKEN_KEY, REFRESH_TOKEN_KEY, SESSION_USER_KEY].forEach((k) => {
        localStorage.removeItem(k);
        sessionStorage.removeItem(k);
      });
    }
  },

  /**
   * Fetch the currently authenticated user's profile.
   */
  async getMe() {
    const { data } = await api.get('/auth/me');
    localStorage.setItem(SESSION_USER_KEY, JSON.stringify(data));
    return data;
  },

  /**
   * Change password.
   */
  async changePassword({ currentPassword, newPassword }) {
    const { data } = await api.put('/auth/password', { currentPassword, newPassword });
    return data;
  },

  /**
   * Request password reset email.
   */
  async requestPasswordReset(email) {
    const { data } = await api.post('/auth/password-reset/request', { email });
    return data;
  },

  /**
   * Complete password reset with token from email.
   */
  async confirmPasswordReset({ token, newPassword }) {
    const { data } = await api.post('/auth/password-reset/confirm', { token, newPassword });
    return data;
  },

  /**
   * Enable 2-factor authentication.
   * @returns {{ qrCodeUrl, backupCodes }}
   */
  async enable2FA() {
    const { data } = await api.post('/auth/2fa/enable');
    return data;
  },

  /**
   * Verify a 2FA TOTP code.
   */
  async verify2FA(code) {
    const { data } = await api.post('/auth/2fa/verify', { code });
    return data;
  },

  /**
   * Read locally-cached user without a network call.
   */
  getCachedUser() {
    try {
      const raw = localStorage.getItem(SESSION_USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  /**
   * Check whether tokens are present (does not validate expiry).
   */
  isAuthenticated() {
    return !!(
      localStorage.getItem(AUTH_TOKEN_KEY) ||
      sessionStorage.getItem(AUTH_TOKEN_KEY)
    );
  },
};

export default authService;

// Updated: 2023-10-04

// Updated: 2023-11-07

// Updated: 2023-12-17

// Updated: 2024-01-09

// Updated: 2024-03-19

// Updated: 2024-05-30

// Updated: 2024-06-21

// Updated: 2024-08-19

// Updated: 2024-08-21

// Updated: 2024-11-27

// Updated: 2025-04-16

// Updated: 2025-05-27

// Updated: 2025-06-21

// Updated: 2025-08-19

// Updated: 2025-08-24

// Updated: 2025-08-27

// Updated: 2025-09-10

// Updated: 2025-11-03

// Updated: 2025-11-06

// Updated: 2025-12-19

// Updated: 2026-01-24

// Updated: 2026-01-29

// Updated: 2026-02-09

// Updated: 2026-02-10
