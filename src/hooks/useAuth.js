import { useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  selectIsAuthenticated,
  selectCurrentUser,
  selectAuthLoading,
  selectAuthError,
  loginThunk,
  logoutThunk,
  logout,
  clearError,
} from '@store/slices/authSlice';
import { USER_ROLE } from '@utils/constants';

/**
 * useAuth — access auth state and actions from any component.
 *
 * @returns {{
 *   user: object|null,
 *   isAuthenticated: boolean,
 *   loading: boolean,
 *   error: string|null,
 *   login: (credentials) => Promise<void>,
 *   logout: () => void,
 *   clearError: () => void,
 *   hasRole: (role) => boolean,
 *   isAdmin: boolean,
 * }}
 */
export function useAuth() {
  const dispatch       = useDispatch();
  const navigate       = useNavigate();
  const user           = useSelector(selectCurrentUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const loading        = useSelector(selectAuthLoading);
  const error          = useSelector(selectAuthError);

  const login = useCallback(async (credentials) => {
    const result = await dispatch(loginThunk(credentials));
    if (loginThunk.fulfilled.match(result)) {
      navigate('/dashboard', { replace: true });
    }
    return result;
  }, [dispatch, navigate]);

  const handleLogout = useCallback(async () => {
    await dispatch(logoutThunk());
    navigate('/login', { replace: true });
  }, [dispatch, navigate]);

  /**
   * Check if the current user has a specific role (or one of several).
   */
  const hasRole = useCallback((roles) => {
    if (!user?.role) return false;
    const allowed = Array.isArray(roles) ? roles : [roles];
    return allowed.includes(user.role);
  }, [user]);

  /**
   * Check if the user has at minimum a given permission level.
   * Role hierarchy: admin > manager > analyst > support > viewer
   */
  const hasMinRole = useCallback((minRole) => {
    const hierarchy = [USER_ROLE.VIEWER, USER_ROLE.SUPPORT, USER_ROLE.ANALYST, USER_ROLE.MANAGER, USER_ROLE.ADMIN];
    const userIdx = hierarchy.indexOf(user?.role);
    const minIdx  = hierarchy.indexOf(minRole);
    return userIdx >= minIdx;
  }, [user]);

  return {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    logout: handleLogout,
    clearError: () => dispatch(clearError()),
    hasRole,
    hasMinRole,
    isAdmin:   user?.role === USER_ROLE.ADMIN,
    isManager: hasMinRole(USER_ROLE.MANAGER),
  };
}

export default useAuth;

// Updated: 2023-09-11

// Updated: 2024-02-11

// Updated: 2024-05-02

// Updated: 2024-06-01

// Updated: 2024-06-20

// Updated: 2024-07-10

// Updated: 2024-10-15

// Updated: 2024-12-02

// Updated: 2024-12-24

// Updated: 2025-04-15

// Updated: 2025-04-24

// Updated: 2025-05-08

// Updated: 2025-05-20

// Updated: 2025-05-23

// Updated: 2025-05-28

// Updated: 2025-06-03

// Updated: 2025-10-09

// Updated: 2025-10-23

// Updated: 2026-01-23
