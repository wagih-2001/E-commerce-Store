'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

import { authService } from '../services/auth.service';
import { useAuthStore } from '../store/auth.store';
import { getApiError } from '@/shared/api/error-handler';

export function useGoogleLogin() {
  const router = useRouter();

  const setToken = useAuthStore(state => state.setToken);
  const setUser = useAuthStore(state => state.setUser);
  const clearAuth = useAuthStore(state => state.clearAuth);

  return useMutation({
    mutationFn: (idToken: string) => authService.googleLogin({ idToken }),

    onSuccess: async data => {
      setToken(data.accessToken);

      try {
        const user = await authService.getProfile();

        setUser(user);

        const returnTo = new URLSearchParams(window.location.search).get('returnTo');
        const nextPath = returnTo?.startsWith('/') && !returnTo.startsWith('//')
          ? returnTo
          : '/';
        router.replace(nextPath);
      } catch (error) {
        clearAuth();
        throw error;
      }
    },

    onError: error => {
      console.error('Google login error:', getApiError(error));
    }
  });
}
