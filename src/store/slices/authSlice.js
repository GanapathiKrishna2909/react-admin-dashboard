import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import authService from '@services/authService';

// ─── Async thunks ─────────────────────────────────────────────────────────────

export const loginThunk = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      return await authService.login(credentials);
    } catch (err) {
      return rejectWithValue(err.message ?? 'Login failed');
    }
  },
);

export const logoutThunk = createAsyncThunk('auth/logoutAsync', async () => {
  await authService.logout();
});

export const fetchMeThunk = createAsyncThunk(
  'auth/fetchMe',
  async (_, { rejectWithValue }) => {
    try {
      return await authService.getMe();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

// ─── Initial state ────────────────────────────────────────────────────────────

const cachedUser = authService.getCachedUser();

const initialState = {
  user:            cachedUser ?? null,
  isAuthenticated: authService.isAuthenticated(),
  loading:         false,
  error:           null,
};

// ─── Slice ────────────────────────────────────────────────────────────────────

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user            = null;
      state.isAuthenticated = false;
      state.error           = null;
      authService.logout();
    },
    clearError(state) {
      state.error = null;
    },
    updateUser(state, action) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error   = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading         = false;
        state.user            = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error   = action.payload;
      });

    // Logout
    builder
      .addCase(logoutThunk.fulfilled, (state) => {
        state.user            = null;
        state.isAuthenticated = false;
      });

    // Fetch me
    builder
      .addCase(fetchMeThunk.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(fetchMeThunk.rejected, (state) => {
        state.user            = null;
        state.isAuthenticated = false;
      });
  },
});

export const { logout, clearError, updateUser } = authSlice.actions;

// ─── Selectors ─────────────────────────────────────────────────────────────────

export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectCurrentUser     = (state) => state.auth.user;
export const selectAuthLoading     = (state) => state.auth.loading;
export const selectAuthError       = (state) => state.auth.error;

export default authSlice.reducer;

// Updated: 2023-10-31

// Updated: 2023-12-21

// Updated: 2024-02-13

// Updated: 2024-05-14

// Updated: 2024-07-29

// Updated: 2024-08-06

// Updated: 2024-10-03

// Updated: 2024-10-10

// Updated: 2025-01-01

// Updated: 2025-01-25

// Updated: 2025-04-22

// Updated: 2025-04-23

// Updated: 2025-05-12

// Updated: 2025-05-12

// Updated: 2025-06-12

// Updated: 2025-06-26

// Updated: 2025-07-15

// Updated: 2025-09-20

// Updated: 2026-01-29

// Updated: 2026-02-12
