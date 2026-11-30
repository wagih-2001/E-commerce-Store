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

  return useMutation({
    mutationFn: (idToken: string) => authService.googleLogin({ idToken }),

    onSuccess: async data => {
      setToken(data.accessToken);

      try {
        const user = await authService.getProfile();

        setUser(user);
        router.replace('/');
      } catch {
        setToken(null);
        setUser(null);

        throw new Error('Failed to retrieve your profile.');
      }
    },

    onError: error => {
      console.error('Google login error:', getApiError(error));
    }
  });
}
