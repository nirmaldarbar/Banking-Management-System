import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, setUnauthorizedHandler, tokenStore } from '../api/client.js';
import { useDialog } from '../components/DialogProvider.jsx';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { alert } = useDialog();
  const [token, setToken] = useState(() => tokenStore.get());

  const signIn = useCallback((newToken) => {
    tokenStore.set(newToken);
    setToken(newToken);
  }, []);

  const signOut = useCallback(async () => {
    try {
      await api.logout();
    } catch {
      /* the session is gone either way */
    }
    tokenStore.clear();
    setToken(null);
  }, []);

  // The server rejected our token (expired after inactivity) -> back to the login screen
  useEffect(() => {
    setUnauthorizedHandler(() => {
      if (!tokenStore.get()) return;
      tokenStore.clear();
      setToken(null);
      alert('Session expired. Please sign in again.');
    });
    return () => setUnauthorizedHandler(() => {});
  }, [alert]);

  const value = useMemo(() => ({ token, signIn, signOut }), [token, signIn, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
