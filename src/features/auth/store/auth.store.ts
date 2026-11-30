import { create } from 'zustand';

import { tokenStore } from '@/shared/api/token';
import type { AuthUser } from '../types/auth.types';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  bootstrapError: boolean;

  setUser: (user: AuthUser | null) => void;
  setToken: (token: string | null) => void;
  setInitialized: (value: boolean) => void;
  setBootstrapError: (value: boolean) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>(set => ({
  user: null,
  isAuthenticated: false,
  isInitialized: false,
  bootstrapError: false,

  setUser: user =>
    set({
      user,
      isAuthenticated: !!user,
      bootstrapError: false
    }),

  setToken: token => {
    tokenStore.set(token);
  },

  setInitialized: value =>
    set({
      isInitialized: value
    }),

  setBootstrapError: value =>
    set({
      bootstrapError: value
    }),

  clearAuth: () => {
    tokenStore.clear();

    set({
      user: null,
      isAuthenticated: false,
      bootstrapError: false
    });
  }
}));
