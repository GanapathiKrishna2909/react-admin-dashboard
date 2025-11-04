import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '@services/api';

export const fetchDashboardStats = createAsyncThunk(
  'dashboard/fetchStats',
  async (dateRange, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/dashboard/stats', { params: { dateRange } });
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const fetchRecentActivity = createAsyncThunk(
  'dashboard/fetchActivity',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/dashboard/activity');
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

// Fallback mock stats used when API is unavailable
const MOCK_STATS = {
  totalRevenue:   { value: 248390, change: 12.4 },
  totalOrders:    { value: 1847,   change: 8.1  },
  activeUsers:    { value: 4293,   change: 3.7  },
  conversionRate: { value: 3.62,   change: -0.8 },
};

const initialState = {
  stats:          MOCK_STATS,
  recentActivity: [],
  dateRange:      'last_30_days',
  loading:        false,
  activityLoading: false,
  error:          null,
  lastFetched:    null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setDateRange(state, action) {
      state.dateRange = action.payload;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardStats.pending,   (s) => { s.loading = true;  s.error = null; })
      .addCase(fetchDashboardStats.fulfilled, (s, a) => {
        s.loading     = false;
        s.stats       = a.payload;
        s.lastFetched = new Date().toISOString();
      })
      .addCase(fetchDashboardStats.rejected,  (s, a) => {
        s.loading = false;
        // Keep mock data visible; just surface the error
        s.error = a.payload;
      })

      .addCase(fetchRecentActivity.pending,   (s) => { s.activityLoading = true; })
      .addCase(fetchRecentActivity.fulfilled, (s, a) => { s.activityLoading = false; s.recentActivity = a.payload; })
      .addCase(fetchRecentActivity.rejected,  (s) => { s.activityLoading = false; });
  },
});

export const { setDateRange, clearError } = dashboardSlice.actions;

export const selectDashboardStats    = (s) => s.dashboard.stats;
export const selectRecentActivity    = (s) => s.dashboard.recentActivity;
export const selectDashboardLoading  = (s) => s.dashboard.loading;
export const selectDashboardDateRange = (s) => s.dashboard.dateRange;

export default dashboardSlice.reducer;

// Updated: 2023-09-22

// Updated: 2023-12-11

// Updated: 2024-02-08

// Updated: 2024-03-28

// Updated: 2024-04-04

// Updated: 2024-07-08

// Updated: 2024-07-09

// Updated: 2024-10-11

// Updated: 2024-11-07

// Updated: 2024-11-22

// Updated: 2025-04-08

// Updated: 2025-04-27

// Updated: 2025-08-11

// Updated: 2025-11-04
