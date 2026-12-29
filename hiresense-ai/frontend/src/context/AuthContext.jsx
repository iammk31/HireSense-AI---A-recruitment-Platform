import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authApi } from '../api/authApi.js';
import { tokenStorage } from '../api/axiosClient.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => tokenStorage.getUser());
  const [loading, setLoading] = useState(Boolean(tokenStorage.getAccessToken()));

  const syncMe = useCallback(async () => {
    if (!tokenStorage.getAccessToken()) {
      setLoading(false);
      return;
    }
    try {
      const res = await authApi.getMe();
      setUser(res.data);
      tokenStorage.setSession({ user: res.data });
    } catch {
      tokenStorage.clear();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    syncMe();
  }, [syncMe]);

  const setAuthSession = useCallback(({ user: nextUser, accessToken, refreshToken }) => {
    tokenStorage.setSession({ user: nextUser, accessToken, refreshToken });
    if (nextUser) setUser(nextUser);
  }, []);

  const logout = useCallback(async () => {
    const refreshToken = tokenStorage.getRefreshToken();
    try {
      await authApi.logout(refreshToken);
    } catch {
      // Ignore network errors during logout cleanup
    } finally {
      tokenStorage.clear();
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user && tokenStorage.getAccessToken()),
        setAuthSession,
        refreshUser: syncMe,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
