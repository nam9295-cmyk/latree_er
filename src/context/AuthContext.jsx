import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { appwriteAccount } from '../lib/appwrite';

const AuthContext = createContext(null);

function normalizeAuthError(error) {
  if (error?.message) {
    return error.message;
  }

  return '로그인 상태를 확인하지 못했습니다.';
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const refreshUser = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const currentUser = await appwriteAccount.get();
      setUser(currentUser);
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const value = useMemo(
    () => ({
      user,
      isLoading,
      error,
      isAuthenticated: Boolean(user),
      refreshUser,
      login: async ({ email, password }) => {
        setError('');

        try {
          await appwriteAccount.createEmailPasswordSession({ email, password });
          const currentUser = await appwriteAccount.get();
          setUser(currentUser);
          return currentUser;
        } catch (loginError) {
          const message = normalizeAuthError(loginError);
          setError(message);
          throw new Error(message);
        }
      },
      logout: async () => {
        await appwriteAccount.deleteSession({ sessionId: 'current' });
        setUser(null);
      },
    }),
    [error, isLoading, refreshUser, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider.');
  }

  return context;
}
