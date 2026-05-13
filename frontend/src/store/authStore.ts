import { create } from 'zustand';
import { User } from '@/types';

const DEV_MODE = process.env.NEXT_PUBLIC_DEV_MODE === 'true';

const devUser: User = {
  id: 'dev-user-id',
  email: 'admin@loanmanagement.com',
  firstName: 'Dev',
  lastName: 'Admin',
  role: 'SUPER_ADMIN',
  isActive: true,
  createdAt: new Date().toISOString(),
};

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: DEV_MODE ? devUser : null,
  isAuthenticated: DEV_MODE,
  isLoading: DEV_MODE ? false : true,
  setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: false }),
  setLoading: (isLoading) => set({ isLoading }),
  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    set({ user: null, isAuthenticated: false, isLoading: false });
  },
}));
