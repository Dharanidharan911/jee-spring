import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import api from '../services/api';

// ─── Storage keys ────────────────────────────────────────────────────────────
const TOKEN_KEY = 'jee_token';
const USER_KEY  = 'jee_user';

// ─── State shape ─────────────────────────────────────────────────────────────
/**
 * @typedef {'CANDIDATE' | 'ADMIN' | 'INVIGILATOR'} UserRole
 *
 * @typedef {Object} AuthUser
 * @property {string}   name  - Display name
 * @property {string}   regId - Registration / employee ID
 * @property {UserRole} role  - User role
 */

/**
 * @typedef {Object} AuthState
 * @property {boolean}      isAuthenticated
 * @property {string|null}  token
 * @property {AuthUser|null} user
 * @property {boolean}      loading  - true while hydrating from localStorage
 */

/** @type {AuthState} */
const initialState = {
  isAuthenticated: false,
  token:           null,
  user:            null,
  loading:         true,   // start true; resolved in the hydration useEffect
};

// ─── Reducer ─────────────────────────────────────────────────────────────────
const AUTH = { LOGIN: 'LOGIN', LOGOUT: 'LOGOUT', HYDRATE: 'HYDRATE' };

function authReducer(state, action) {
  switch (action.type) {
    case AUTH.HYDRATE:
      return { ...state, ...action.payload, loading: false };
    case AUTH.LOGIN:
      return {
        isAuthenticated: true,
        token:   action.payload.token,
        user:    action.payload.user,
        loading: false,
      };
    case AUTH.LOGOUT:
      return { isAuthenticated: false, token: null, user: null, loading: false };
    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────
const AuthContext = createContext(null);

/**
 * AuthProvider
 * Wrap the router with this to make auth state available app-wide.
 */
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // ── 1. Hydrate from localStorage on first mount ──────────────────────────
  useEffect(() => {
    try {
      const token = localStorage.getItem(TOKEN_KEY);
      const user  = JSON.parse(localStorage.getItem(USER_KEY));
      if (token && user) {
        dispatch({ type: AUTH.HYDRATE, payload: { isAuthenticated: true, token, user } });
        return;
      }
    } catch {
      // Corrupt storage — ignore and fall through
    }
    dispatch({ type: AUTH.HYDRATE, payload: { isAuthenticated: false, token: null, user: null } });
  }, []);

  // ── 2. Persist / clear localStorage whenever auth state changes ──────────
  useEffect(() => {
    if (state.loading) return;
    if (state.isAuthenticated && state.token) {
      localStorage.setItem(TOKEN_KEY, state.token);
      localStorage.setItem(USER_KEY, JSON.stringify(state.user));
    } else {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
  }, [state.isAuthenticated, state.token, state.user, state.loading]);

  // ── 3. Listen for forced-logout events from the Axios 401/403 interceptor ─
  const logoutFn = useCallback(() => {
    dispatch({ type: AUTH.LOGOUT });
  }, []);

  useEffect(() => {
    window.addEventListener('jee:unauthorized', logoutFn);
    return () => window.removeEventListener('jee:unauthorized', logoutFn);
  }, [logoutFn]);

  // ── 4. Login — calls POST /api/auth/login ────────────────────────────────
  /**
   * Authenticates the user against the Spring backend.
   * @param {string} regId
   * @param {string} password
   * @returns {Promise<void>}
   * @throws {Error} with a user-friendly message on failure
   */
  const login = useCallback(async (regId, password) => {
    // api.js will automatically attach the token on subsequent calls;
    // this request itself doesn't need it.
    const { data } = await api.post('/auth/login', { regId, password });

    /**
     * Expected backend shape (AuthResponse.java):
     * { token, name, regId, role }
     */
    const { token, name, role } = data;
    const user = { name, regId: data.regId ?? regId, role };

    dispatch({ type: AUTH.LOGIN, payload: { token, user } });
  }, []);

  // ── 5. Logout ────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    dispatch({ type: AUTH.LOGOUT });
  }, []);

  const value = {
    isAuthenticated: state.isAuthenticated,
    token:           state.token,
    user:            state.user,
    loading:         state.loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * useAuth — convenience hook.
 * @throws if used outside <AuthProvider>
 */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an <AuthProvider>');
  return ctx;
}

export default AuthContext;
