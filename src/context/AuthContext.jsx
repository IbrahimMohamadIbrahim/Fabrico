import { createContext, useCallback, useContext, useMemo } from 'react';
import { ADMIN_CONFIG } from '../config/adminConfig';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const AuthContext = createContext(null);

const AUTH_STORAGE_KEY = 'fabrico_admin_session_v1';

export function AuthProvider({ children }) {
  const [session, setSession] = useLocalStorage(AUTH_STORAGE_KEY, null);

  const login = useCallback(
    (username, password) => {
      if (
        username.trim() === ADMIN_CONFIG.username &&
        password === ADMIN_CONFIG.password
      ) {
        const nextSession = {
          username: ADMIN_CONFIG.username,
          displayName: ADMIN_CONFIG.displayName,
          role: ADMIN_CONFIG.role,
          loggedInAt: new Date().toISOString(),
        };
        setSession(nextSession);
        return { ok: true, user: nextSession };
      }
      return { ok: false, error: 'Invalid username or password.' };
    },
    [setSession]
  );

  const logout = useCallback(() => {
    setSession(null);
  }, [setSession]);

  const value = useMemo(
    () => ({
      user: session,
      isAuthenticated: Boolean(session),
      login,
      logout,
    }),
    [session, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
