import { configureStore } from '@reduxjs/toolkit';
import authReducer      from './slices/authSlice';
import ordersReducer    from './slices/ordersSlice';
import productsReducer  from './slices/productsSlice';
import dashboardReducer from './slices/dashboardSlice';

export const store = configureStore({
  reducer: {
    auth:      authReducer,
    orders:    ordersReducer,
    products:  productsReducer,
    dashboard: dashboardReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types (they may carry Date objects or Blobs)
        ignoredActions: ['orders/exportCsv/fulfilled', 'auth/login/fulfilled'],
        ignoredPaths: ['auth.user.lastLogin'],
      },
    }),
  devTools: import.meta.env.DEV,
});

export default store;

// Updated: 2023-10-18

// Updated: 2023-11-27

// Updated: 2023-11-27

// Updated: 2023-12-08

// Updated: 2024-01-24

// Updated: 2024-05-02

// Updated: 2024-07-18

// Updated: 2024-08-21

// Updated: 2024-11-05

// Updated: 2024-12-13

// Updated: 2024-12-24

// Updated: 2025-01-20

// Updated: 2025-01-24

// Updated: 2025-01-25

// Updated: 2025-07-21

// Updated: 2025-08-25

// Updated: 2025-09-25

// Updated: 2025-11-18

// Updated: 2025-12-10
