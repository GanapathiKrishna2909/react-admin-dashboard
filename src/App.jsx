import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DashboardLayout from '@components/layout/DashboardLayout';
import LoadingSpinner from '@components/common/LoadingSpinner';
import { selectIsAuthenticated } from '@store/slices/authSlice';

// Lazy-load pages for code splitting
const Dashboard  = lazy(() => import('@pages/Dashboard'));
const Orders     = lazy(() => import('@pages/Orders'));
const Products   = lazy(() => import('@pages/Products'));
const Users      = lazy(() => import('@pages/Users'));
const Analytics  = lazy(() => import('@pages/Analytics'));
const Settings   = lazy(() => import('@pages/Settings'));
const Login      = lazy(() => import('@pages/Login'));
const NotFound   = lazy(() => import('@pages/NotFound'));

// Auth guard: redirects unauthenticated users to /login
function RequireAuth() {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Outlet />;
}

// Redirect already-authed users away from login
function RedirectIfAuth() {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}

const PageLoader = () => (
  <div className="flex h-screen w-full items-center justify-center bg-surface-50 dark:bg-surface-950">
    <LoadingSpinner size="lg" />
  </div>
);

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public routes */}
        <Route element={<RedirectIfAuth />}>
          <Route path="/login" element={<Login />} />
        </Route>

        {/* Protected routes — wrapped in DashboardLayout */}
        <Route element={<RequireAuth />}>
          <Route element={<DashboardLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard"  element={<Dashboard />} />
            <Route path="/orders"     element={<Orders />} />
            <Route path="/products"   element={<Products />} />
            <Route path="/users"      element={<Users />} />
            <Route path="/analytics"  element={<Analytics />} />
            <Route path="/settings"   element={<Settings />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

// Updated: 2023-11-09

// Updated: 2024-02-01

// Updated: 2024-03-02

// Updated: 2024-04-12

// Updated: 2024-06-12

// Updated: 2024-07-15

// Updated: 2024-07-22

// Updated: 2024-11-15

// Updated: 2025-01-14

// Updated: 2025-01-23

// Updated: 2025-02-13

// Updated: 2025-02-26

// Updated: 2025-04-07

// Updated: 2025-04-07

// Updated: 2025-04-29

// Updated: 2025-05-29

// Updated: 2025-06-24

// Updated: 2025-10-17

// Updated: 2025-10-28

// Updated: 2026-01-05

// Updated: 2026-02-12

// Updated: 2026-03-05
