'use client';

import { createContext, useContext, useEffect, ReactNode } from 'react';
import { useAuthStore } from '@/store/authStore';
import { authApi } from '@/services/api';

const DEV_MODE = process.env.NEXT_PUBLIC_DEV_MODE === 'true';

interface AuthContextType {
  login: (email: string, password: string) => Promise<any>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { setUser, logout: storeLogout, setLoading, user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (DEV_MODE) {
      setLoading(false);
      return;
    }
    const initAuth = async () => {
      try {
        const token = localStorage.getItem('accessToken');
        if (token) {
          const { data } = await authApi.me();
          setUser(data.data);
        } else {
          setLoading(false);
        }
      } catch {
        setLoading(false);
      }
    };
    initAuth();
  }, [setUser, setLoading]);

  const login = async (email: string, password: string) => {
    if (DEV_MODE) {
      return { user: useAuthStore.getState().user };
    }
    const { data } = await authApi.login(email, password);
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
    return data;
  };

  const logout = async () => {
    if (DEV_MODE) {
      storeLogout();
      return;
    }
    try {
      await authApi.logout();
    } catch {
    } finally {
      storeLogout();
    }
  };

  return (
    <AuthContext.Provider value={{ login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
