'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

import { authService } from '../services/auth.service';
import { useAuthStore } from '../store/auth.store';
import type { LoginDto } from '../types/auth.types';

export function useLogin() {
  const router = useRouter();

  const setToken = useAuthStore(state => state.setToken);
  const setUser = useAuthStore(state => state.setUser);
  const clearAuth = useAuthStore(state => state.clearAuth);

  return useMutation({
    mutationFn: async (data: LoginDto) => {
      const authData = await authService.login(data);

      setToken(authData.accessToken);

      try {
        const user = await authService.getProfile();

        return {
          accessToken: authData.accessToken,
          user
        };
      } catch (error) {
        clearAuth();
        throw error;
      }
    },

    onSuccess: ({ accessToken, user }) => {
      setToken(accessToken);
      setUser(user);

      const returnTo = new URLSearchParams(window.location.search).get('returnTo');
      const nextPath = returnTo?.startsWith('/') && !returnTo.startsWith('//')
        ? returnTo
        : '/';
      router.replace(nextPath);
    }
  });
}
